import type { RelatedItem } from '@/types/common'
import type { ProcessStep } from '@/types/process-step'

// 업무 프로세스 (Notion 업무 프로세스 DB)
export type Process = {
  id: string
  name: string
  slug: string
  overview: string
  isPublic: boolean
  relatedTerms: RelatedItem[]
  relatedConcepts: RelatedItem[]
  // 역방향 relation: 소속 프로세스가 이 프로세스인 단계 목록 (순서 정렬은 조회 계층에서 수행)
  steps: ProcessStep[]
}
