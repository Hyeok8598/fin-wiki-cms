import type { RelatedItem } from '@/types/common'

// 업무 개념 (Notion 업무 개념 DB)
export type Concept = {
  id: string
  name: string
  slug: string
  summary: string
  isPublic: boolean
  relatedTerms: RelatedItem[]
  // 양방향 relation: 이 개념이 관련 개념으로 가리키는 개념
  relatedConcepts: RelatedItem[]
  // 양방향 relation의 역방향: 이 개념을 관련 개념으로 가리키는 개념
  reverseRelatedConcepts: RelatedItem[]
  // 역방향 relation: 이 개념을 관련 개념으로 가진 업무 프로세스
  linkedProcesses: RelatedItem[]
}
