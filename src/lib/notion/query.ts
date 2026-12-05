import type {
  PageObjectResponse,
  QueryDataSourceFilter,
} from '@notionhq/client'
import { isFullPage } from '@notionhq/client'

import { getDataSourceId, getNotionClient } from '@/lib/notion/client'

// Notion dataSources.query 한 번에 가져올 수 있는 최대 개수
const PAGE_SIZE = 100

// 필터에 맞는 모든 페이지를 커서 기반으로 끝까지 가져온다
// filter를 생략하면 DB의 전체 페이지를 반환한다
export async function queryAllPages(
  databaseId: string,
  filter?: QueryDataSourceFilter
): Promise<PageObjectResponse[]> {
  const dataSourceId = await getDataSourceId(databaseId)
  const notion = getNotionClient()
  const pages: PageObjectResponse[] = []
  let cursor: string | undefined

  do {
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      filter,
      start_cursor: cursor,
      page_size: PAGE_SIZE,
    })

    for (const result of response.results) {
      if (isFullPage(result)) {
        pages.push(result)
      }
    }

    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined
  } while (cursor)

  return pages
}
