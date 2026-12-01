import type { RelatedItem } from '@/types/common'

// 용어 (Notion 용어 DB)
export type Term = {
  id: string
  name: string
  englishName: string
  slug: string
  definition: string
  isPublic: boolean
  relatedTerms: RelatedItem[]
  relatedConcepts: RelatedItem[]
  // 역방향 relation: 이 용어를 관련 용어로 가진 업무 개념
  linkedConcepts: RelatedItem[]
  // 역방향 relation: 이 용어를 관련 용어로 가진 업무 프로세스
  linkedProcesses: RelatedItem[]
}
