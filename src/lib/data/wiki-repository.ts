import type { RelatedItem } from '@/types/common'
import type { Concept } from '@/types/concept'
import type { Process } from '@/types/process'
import type { Term } from '@/types/term'
import {
  DUMMY_CONCEPTS,
  DUMMY_PROCESSES,
  DUMMY_TERMS,
} from '@/lib/data/dummy-data'

// 키워드 검색 결과: 유형별 항목 목록 (id, slug, name만 담는다)
export type WikiSearchResult = {
  terms: RelatedItem[]
  concepts: RelatedItem[]
  processes: RelatedItem[]
}

// 위키 데이터 접근 인터페이스
// 모든 조회 함수는 공개 항목(isPublic === true)만 반환한다.
// Task 014에서 Notion 구현으로 교체하더라도 이 인터페이스는 유지한다.
export type WikiRepository = {
  getTerms: () => Promise<Term[]>
  getTermBySlug: (slug: string) => Promise<Term | null>
  getConcepts: () => Promise<Concept[]>
  getConceptBySlug: (slug: string) => Promise<Concept | null>
  getProcesses: () => Promise<Process[]>
  getProcessBySlug: (slug: string) => Promise<Process | null>
  // 이름(용어명, 개념명, 프로세스명)에 키워드가 부분 포함된 공개 항목을 찾는다. 본문은 검색하지 않는다.
  searchByName: (keyword: string) => Promise<WikiSearchResult>
}

// 공개 항목만 남기는 헬퍼
function onlyPublic<T extends { isPublic: boolean }>(items: T[]): T[] {
  return items.filter(item => item.isPublic)
}

// 슬러그로 공개 항목 하나를 찾는다. 비공개 항목은 null로 취급한다.
function findPublicBySlug<T extends { slug: string; isPublic: boolean }>(
  items: T[],
  slug: string
): T | null {
  return items.find(item => item.slug === slug && item.isPublic) ?? null
}

// 이름 필드에 키워드(소문자 비교)가 포함된 항목만 남긴다
function filterByName<T extends { name: string }>(
  items: T[],
  normalizedKeyword: string
): T[] {
  return items.filter(item =>
    item.name.toLowerCase().includes(normalizedKeyword)
  )
}

// 더미 데이터 구현체
export const dummyWikiRepository: WikiRepository = {
  async getTerms() {
    return onlyPublic(DUMMY_TERMS)
  },
  async getTermBySlug(slug) {
    return findPublicBySlug(DUMMY_TERMS, slug)
  },
  async getConcepts() {
    return onlyPublic(DUMMY_CONCEPTS)
  },
  async getConceptBySlug(slug) {
    return findPublicBySlug(DUMMY_CONCEPTS, slug)
  },
  async getProcesses() {
    return onlyPublic(DUMMY_PROCESSES)
  },
  async getProcessBySlug(slug) {
    const process = findPublicBySlug(DUMMY_PROCESSES, slug)
    if (!process) return null
    // 프로세스 단계는 순서대로 정렬해 반환한다
    return {
      ...process,
      steps: [...process.steps].sort((a, b) => a.order - b.order),
    }
  },
  async searchByName(keyword) {
    const normalizedKeyword = keyword.trim().toLowerCase()
    if (!normalizedKeyword) {
      return { terms: [], concepts: [], processes: [] }
    }
    return {
      terms: filterByName(onlyPublic(DUMMY_TERMS), normalizedKeyword),
      concepts: filterByName(onlyPublic(DUMMY_CONCEPTS), normalizedKeyword),
      processes: filterByName(onlyPublic(DUMMY_PROCESSES), normalizedKeyword),
    }
  },
}

// 앱 전체에서 사용하는 데이터 접근 진입점
export const wikiRepository: WikiRepository = dummyWikiRepository
