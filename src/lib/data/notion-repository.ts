import type {
  PageObjectResponse,
  QueryDataSourceFilter,
} from '@notionhq/client'
import { APIResponseError } from '@notionhq/client'
import { unstable_cache } from 'next/cache'

import { env } from '@/lib/env'
import { WikiDataError } from '@/lib/notion/errors'
import { queryAllPages } from '@/lib/notion/query'
import {
  readCheckbox,
  readNumber,
  readRelationIds,
  readRichText,
  readTitle,
} from '@/lib/notion/property-readers'
import { dummyWikiRepository } from '@/lib/data/wiki-repository'
import type {
  WikiRepository,
  WikiSearchResult,
} from '@/lib/data/wiki-repository'
import type { Concept } from '@/types/concept'
import type { ContentVisibility, RelatedItem } from '@/types/common'
import type { Process } from '@/types/process'
import type { ProcessStep } from '@/types/process-step'
import type { Term } from '@/types/term'
import {
  CONCEPT_PROPERTIES,
  PROCESS_PROPERTIES,
  PROCESS_STEP_PROPERTIES,
  TERM_PROPERTIES,
} from '@/types/notion-properties'

// 관련 항목 참조 인덱스: 페이지 ID -> 슬러그와 이름
// 공개 항목만 담으므로 relation이 비공개 항목을 가리켜도 결과에서 자동으로 빠진다
type RelatedIndex = Map<string, RelatedItem>

type RelatedIndexes = {
  terms: RelatedIndex
  concepts: RelatedIndex
  processes: RelatedIndex
}

export type WikiSnapshot = {
  terms: Term[]
  concepts: Concept[]
  processes: Process[]
}

// 속성 단위 필터 타입 (and 조건의 항목으로 쓸 수 있는 형태)
type PropertyFilter = Extract<QueryDataSourceFilter, { property: string }>

// 공개 여부 체크박스가 true인 항목만 고르는 필터
function publicOnly(propertyName: string): PropertyFilter {
  return { property: propertyName, checkbox: { equals: true } }
}

// 공개 범위에 맞는 조회 필터. all이면 필터를 두지 않아 비공개 항목도 가져온다
function visibilityFilter(
  visibility: ContentVisibility,
  propertyName: string
): PropertyFilter | undefined {
  return visibility === 'public' ? publicOnly(propertyName) : undefined
}

function requireDatabaseId(databaseId: string | undefined, envName: string) {
  if (!databaseId) {
    throw new WikiDataError(`${envName} 미설정`)
  }
  return databaseId
}

// 서버 로그에 남길 오류 요약. 토큰이나 요청 정보가 섞이지 않도록 코드와 상태만 남긴다
function describeError(error: unknown): string {
  const cause = error instanceof WikiDataError ? error.internalCause : error
  if (typeof cause === 'string') return cause
  if (cause instanceof APIResponseError) return `${cause.code} ${cause.status}`
  if (cause instanceof Error) return cause.name
  return '알 수 없는 오류'
}

function toRelatedItem(
  page: PageObjectResponse,
  nameProperty: string,
  slugProperty: string
): RelatedItem {
  return {
    id: page.id,
    slug: readRichText(page, slugProperty),
    name: readTitle(page, nameProperty),
  }
}

function buildRelatedIndex(
  pages: PageObjectResponse[],
  nameProperty: string,
  slugProperty: string
): RelatedIndex {
  return new Map(
    pages.map(page => [
      page.id,
      toRelatedItem(page, nameProperty, slugProperty),
    ])
  )
}

// relation ID 목록을 인덱스에서 찾아 참조 정보로 바꾼다. 인덱스에 없는 항목은 제외한다
function resolveRelations(
  page: PageObjectResponse,
  propertyName: string,
  index: RelatedIndex
): RelatedItem[] {
  return readRelationIds(page, propertyName).flatMap(id => {
    const item = index.get(id)
    return item ? [item] : []
  })
}

function toTerm(page: PageObjectResponse, indexes: RelatedIndexes): Term {
  return {
    id: page.id,
    name: readTitle(page, TERM_PROPERTIES.name),
    englishName: readRichText(page, TERM_PROPERTIES.englishName),
    slug: readRichText(page, TERM_PROPERTIES.slug),
    definition: readRichText(page, TERM_PROPERTIES.definition),
    isPublic: readCheckbox(page, TERM_PROPERTIES.isPublic),
    relatedTerms: resolveRelations(
      page,
      TERM_PROPERTIES.relatedTerms,
      indexes.terms
    ),
    relatedConcepts: resolveRelations(
      page,
      TERM_PROPERTIES.relatedConcepts,
      indexes.concepts
    ),
    linkedConcepts: resolveRelations(
      page,
      TERM_PROPERTIES.linkedConcepts,
      indexes.concepts
    ),
    linkedProcesses: resolveRelations(
      page,
      TERM_PROPERTIES.linkedProcesses,
      indexes.processes
    ),
  }
}

function toConcept(page: PageObjectResponse, indexes: RelatedIndexes): Concept {
  return {
    id: page.id,
    name: readTitle(page, CONCEPT_PROPERTIES.name),
    slug: readRichText(page, CONCEPT_PROPERTIES.slug),
    summary: readRichText(page, CONCEPT_PROPERTIES.summary),
    isPublic: readCheckbox(page, CONCEPT_PROPERTIES.isPublic),
    relatedTerms: resolveRelations(
      page,
      CONCEPT_PROPERTIES.relatedTerms,
      indexes.terms
    ),
    relatedConcepts: resolveRelations(
      page,
      CONCEPT_PROPERTIES.relatedConcepts,
      indexes.concepts
    ),
    reverseRelatedConcepts: resolveRelations(
      page,
      CONCEPT_PROPERTIES.reverseRelatedConcepts,
      indexes.concepts
    ),
    linkedProcesses: resolveRelations(
      page,
      CONCEPT_PROPERTIES.linkedProcesses,
      indexes.processes
    ),
  }
}

function toProcessStep(page: PageObjectResponse): {
  processId: string
  step: ProcessStep
} | null {
  // 소속 프로세스가 없는 단계는 어느 프로세스에도 속하지 않으므로 건너뛴다
  const [processId] = readRelationIds(page, PROCESS_STEP_PROPERTIES.processId)
  if (!processId) return null

  return {
    processId,
    step: {
      id: page.id,
      name: readTitle(page, PROCESS_STEP_PROPERTIES.name),
      order: readNumber(page, PROCESS_STEP_PROPERTIES.order),
      description: readRichText(page, PROCESS_STEP_PROPERTIES.description),
      processId,
    },
  }
}

// 프로세스 ID별 단계 목록을 만들고 순서 기준으로 정렬한다
function groupStepsByProcess(
  pages: PageObjectResponse[]
): Map<string, ProcessStep[]> {
  const stepsByProcess = new Map<string, ProcessStep[]>()

  for (const page of pages) {
    const mapped = toProcessStep(page)
    if (!mapped) continue

    const steps = stepsByProcess.get(mapped.processId) ?? []
    steps.push(mapped.step)
    stepsByProcess.set(mapped.processId, steps)
  }

  for (const steps of stepsByProcess.values()) {
    steps.sort((a, b) => a.order - b.order)
  }
  return stepsByProcess
}

function toProcess(
  page: PageObjectResponse,
  indexes: RelatedIndexes,
  stepsByProcess: Map<string, ProcessStep[]>
): Process {
  return {
    id: page.id,
    name: readTitle(page, PROCESS_PROPERTIES.name),
    slug: readRichText(page, PROCESS_PROPERTIES.slug),
    overview: readRichText(page, PROCESS_PROPERTIES.overview),
    isPublic: readCheckbox(page, PROCESS_PROPERTIES.isPublic),
    relatedTerms: resolveRelations(
      page,
      PROCESS_PROPERTIES.relatedTerms,
      indexes.terms
    ),
    relatedConcepts: resolveRelations(
      page,
      PROCESS_PROPERTIES.relatedConcepts,
      indexes.concepts
    ),
    steps: stepsByProcess.get(page.id) ?? [],
  }
}

// 4개 데이터베이스를 한 번에 읽어 스냅샷을 만든다
// visibility가 public이면 공개 항목만, all이면 비공개 항목까지 담는다
// relation 인덱스는 같은 스냅샷 안의 항목만 참조하므로, 범위에 따라 결과가 자동으로 맞춰진다
export async function loadWikiSnapshot(
  visibility: ContentVisibility
): Promise<WikiSnapshot> {
  try {
    const [termPages, conceptPages, processPages, stepPages] =
      await Promise.all([
        queryAllPages(
          requireDatabaseId(env.NOTION_TERM_DB_ID, 'NOTION_TERM_DB_ID'),
          visibilityFilter(visibility, TERM_PROPERTIES.isPublic)
        ),
        queryAllPages(
          requireDatabaseId(env.NOTION_CONCEPT_DB_ID, 'NOTION_CONCEPT_DB_ID'),
          visibilityFilter(visibility, CONCEPT_PROPERTIES.isPublic)
        ),
        queryAllPages(
          requireDatabaseId(env.NOTION_PROCESS_DB_ID, 'NOTION_PROCESS_DB_ID'),
          visibilityFilter(visibility, PROCESS_PROPERTIES.isPublic)
        ),
        // 단계에는 공개 여부가 없으므로 전체를 읽고, 공개 프로세스에 속한 단계만 남긴다
        queryAllPages(
          requireDatabaseId(
            env.NOTION_PROCESS_STEP_DB_ID,
            'NOTION_PROCESS_STEP_DB_ID'
          )
        ),
      ])

    const indexes: RelatedIndexes = {
      terms: buildRelatedIndex(
        termPages,
        TERM_PROPERTIES.name,
        TERM_PROPERTIES.slug
      ),
      concepts: buildRelatedIndex(
        conceptPages,
        CONCEPT_PROPERTIES.name,
        CONCEPT_PROPERTIES.slug
      ),
      processes: buildRelatedIndex(
        processPages,
        PROCESS_PROPERTIES.name,
        PROCESS_PROPERTIES.slug
      ),
    }
    const stepsByProcess = groupStepsByProcess(stepPages)

    return {
      terms: termPages.map(page => toTerm(page, indexes)),
      concepts: conceptPages.map(page => toConcept(page, indexes)),
      processes: processPages.map(page =>
        toProcess(page, indexes, stepsByProcess)
      ),
    }
  } catch (error) {
    console.error('[notion] 데이터 조회 실패:', describeError(error))
    throw error instanceof WikiDataError ? error : new WikiDataError(error)
  }
}

// 스냅샷 캐시 재검증 주기(초). 이 시간이 지나야 다음 요청에서 Notion을 다시 조회한다
const SNAPSHOT_REVALIDATE_SECONDS = 60
// 스냅샷 캐시 무효화 태그. revalidateTag로 즉시 비울 때 사용한다
const WIKI_SNAPSHOT_CACHE_TAG = 'wiki-snapshot'

// 스냅샷을 Data Cache에 저장한다. 실패한 조회는 캐시되지 않는다
// 공개 화면 전용 캐시: 항상 public 범위만 캐시한다 (비공개 항목이 캐시에 들어가지 않도록)
const getCachedWikiSnapshot = unstable_cache(
  () => loadWikiSnapshot('public'),
  [WIKI_SNAPSHOT_CACHE_TAG],
  {
    tags: [WIKI_SNAPSHOT_CACHE_TAG],
    revalidate: SNAPSHOT_REVALIDATE_SECONDS,
  }
)

// 슬러그로 항목을 찾는다. 스냅샷에는 공개 항목만 있으므로 비공개 항목은 null이 된다
function findBySlug<T extends { slug: string }>(
  items: T[],
  slug: string
): T | null {
  return items.find(item => item.slug === slug) ?? null
}

// 공개 항목 중 이름(title)에 키워드가 부분 포함된 항목만 고르는 필터
function nameSearchFilter(
  publicPropertyName: string,
  namePropertyName: string,
  keyword: string
): QueryDataSourceFilter {
  return {
    and: [
      publicOnly(publicPropertyName),
      { property: namePropertyName, title: { contains: keyword } },
    ],
  }
}

// 용어, 업무 개념, 업무 프로세스 DB를 이름 기준으로 병렬 검색한다
// 관계 해석 없이 id, name, slug만 읽으며, 빈 키워드는 Notion을 호출하지 않는다
async function searchWikiByName(keyword: string): Promise<WikiSearchResult> {
  const normalizedKeyword = keyword.trim()
  if (!normalizedKeyword) {
    return { terms: [], concepts: [], processes: [] }
  }

  try {
    const [termPages, conceptPages, processPages] = await Promise.all([
      queryAllPages(
        requireDatabaseId(env.NOTION_TERM_DB_ID, 'NOTION_TERM_DB_ID'),
        nameSearchFilter(
          TERM_PROPERTIES.isPublic,
          TERM_PROPERTIES.name,
          normalizedKeyword
        )
      ),
      queryAllPages(
        requireDatabaseId(env.NOTION_CONCEPT_DB_ID, 'NOTION_CONCEPT_DB_ID'),
        nameSearchFilter(
          CONCEPT_PROPERTIES.isPublic,
          CONCEPT_PROPERTIES.name,
          normalizedKeyword
        )
      ),
      queryAllPages(
        requireDatabaseId(env.NOTION_PROCESS_DB_ID, 'NOTION_PROCESS_DB_ID'),
        nameSearchFilter(
          PROCESS_PROPERTIES.isPublic,
          PROCESS_PROPERTIES.name,
          normalizedKeyword
        )
      ),
    ])

    return {
      terms: termPages.map(page =>
        toRelatedItem(page, TERM_PROPERTIES.name, TERM_PROPERTIES.slug)
      ),
      concepts: conceptPages.map(page =>
        toRelatedItem(page, CONCEPT_PROPERTIES.name, CONCEPT_PROPERTIES.slug)
      ),
      processes: processPages.map(page =>
        toRelatedItem(page, PROCESS_PROPERTIES.name, PROCESS_PROPERTIES.slug)
      ),
    }
  } catch (error) {
    console.error('[notion] 키워드 검색 실패:', describeError(error))
    throw error instanceof WikiDataError ? error : new WikiDataError(error)
  }
}

// Notion 구현체. 공개 항목만 반환하며 오류 시 고정 메시지의 WikiDataError를 던진다
const liveNotionRepository: WikiRepository = {
  async getTerms() {
    return (await getCachedWikiSnapshot()).terms
  },
  async getTermBySlug(slug) {
    return findBySlug((await getCachedWikiSnapshot()).terms, slug)
  },
  async getConcepts() {
    return (await getCachedWikiSnapshot()).concepts
  },
  async getConceptBySlug(slug) {
    return findBySlug((await getCachedWikiSnapshot()).concepts, slug)
  },
  async getProcesses() {
    return (await getCachedWikiSnapshot()).processes
  },
  async getProcessBySlug(slug) {
    return findBySlug((await getCachedWikiSnapshot()).processes, slug)
  },
  async searchByName(keyword) {
    return searchWikiByName(keyword)
  },
}

// WIKI_DATA_SOURCE=dummy이면 Notion 대신 더미 데이터를 쓴다 (E2E 테스트 전용)
// 페이지는 이 이름을 그대로 쓰므로, 데이터 소스 전환은 이 한 곳에서만 일어난다
export const notionWikiRepository: WikiRepository =
  env.WIKI_DATA_SOURCE === 'dummy' ? dummyWikiRepository : liveNotionRepository
