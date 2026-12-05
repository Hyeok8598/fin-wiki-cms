import { Client } from '@notionhq/client'

import { env } from '@/lib/env'
import { WikiDataError } from '@/lib/notion/errors'

// 서버 전용 Notion 클라이언트 (싱글톤)
let notionClient: Client | null = null

export function getNotionClient(): Client {
  if (!env.NOTION_API_KEY) {
    throw new WikiDataError('NOTION_API_KEY 미설정')
  }
  if (!notionClient) {
    notionClient = new Client({ auth: env.NOTION_API_KEY })
  }
  return notionClient
}

// Database ID -> Data Source ID 매핑 캐시 (모듈 메모리에 1회 보관)
// 값은 Promise로 저장해 동시 요청이 databases.retrieve를 중복 호출하지 않게 한다
const dataSourceIdCache = new Map<string, Promise<string>>()

// 실패한 조회는 캐시에서 제거해 다음 요청에서 다시 시도하게 한다
export function getDataSourceId(databaseId: string): Promise<string> {
  const cached = dataSourceIdCache.get(databaseId)
  if (cached) return cached

  const pending = resolveDataSourceId(databaseId).catch(error => {
    dataSourceIdCache.delete(databaseId)
    throw error
  })
  dataSourceIdCache.set(databaseId, pending)
  return pending
}

async function resolveDataSourceId(databaseId: string): Promise<string> {
  const database = await getNotionClient().databases.retrieve({
    database_id: databaseId,
  })

  // 부분 응답(PartialDatabaseObjectResponse)에는 data_sources가 없다
  if (!('data_sources' in database) || database.data_sources.length === 0) {
    throw new WikiDataError('데이터 소스 없음')
  }
  return database.data_sources[0].id
}
