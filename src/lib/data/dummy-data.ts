import type { Concept } from '@/types/concept'
import type { Process } from '@/types/process'
import type { Term } from '@/types/term'

// 더미 데이터 (Task 005 전용)
// Task 014에서 Notion 구현으로 교체되며, 화면 개발을 위해 공개/비공개 항목을 함께 둔다

export const DUMMY_TERMS: Term[] = [
  {
    id: 'term-001',
    name: '담보인정비율',
    englishName: 'Loan To Value (LTV)',
    slug: 'ltv',
    definition: '담보 가치 대비 대출 금액의 비율을 뜻한다.',
    isPublic: true,
    relatedTerms: [{ id: 'term-002', slug: 'credit-rating', name: '신용등급' }],
    relatedConcepts: [
      { id: 'concept-001', slug: 'credit-review', name: '여신 심사' },
    ],
    linkedConcepts: [],
    linkedProcesses: [],
  },
  {
    id: 'term-002',
    name: '신용등급',
    englishName: 'Credit Rating',
    slug: 'credit-rating',
    definition: '차주의 상환 능력을 등급으로 나타낸 것이다.',
    isPublic: true,
    relatedTerms: [{ id: 'term-001', slug: 'ltv', name: '담보인정비율' }],
    relatedConcepts: [
      { id: 'concept-001', slug: 'credit-review', name: '여신 심사' },
    ],
    linkedConcepts: [],
    linkedProcesses: [],
  },
  {
    id: 'term-003',
    name: '내부 검토용 용어',
    englishName: 'Internal Draft',
    slug: 'internal-draft',
    definition: '아직 공개되지 않은 초안 용어이다.',
    isPublic: false,
    relatedTerms: [],
    relatedConcepts: [],
    linkedConcepts: [],
    linkedProcesses: [],
  },
]

export const DUMMY_CONCEPTS: Concept[] = [
  {
    id: 'concept-001',
    name: '여신 심사',
    slug: 'credit-review',
    summary: '대출 신청 건의 상환 가능성과 위험을 평가하는 업무이다.',
    isPublic: true,
    relatedTerms: [
      { id: 'term-001', slug: 'ltv', name: '담보인정비율' },
      { id: 'term-002', slug: 'credit-rating', name: '신용등급' },
    ],
    relatedConcepts: [],
    reverseRelatedConcepts: [],
    linkedProcesses: [
      { id: 'process-001', slug: 'loan-application', name: '대출 신청 접수' },
    ],
  },
  {
    id: 'concept-002',
    name: '비공개 개념',
    slug: 'private-concept',
    summary: '공개되지 않은 개념 설명이다.',
    isPublic: false,
    relatedTerms: [],
    relatedConcepts: [],
    reverseRelatedConcepts: [],
    linkedProcesses: [],
  },
]

export const DUMMY_PROCESSES: Process[] = [
  {
    id: 'process-001',
    name: '대출 신청 접수',
    slug: 'loan-application',
    overview: '고객의 대출 신청을 접수하고 필요한 서류를 확인하는 절차이다.',
    isPublic: true,
    relatedTerms: [{ id: 'term-001', slug: 'ltv', name: '담보인정비율' }],
    relatedConcepts: [
      { id: 'concept-001', slug: 'credit-review', name: '여신 심사' },
    ],
    // 단계는 순서와 무관하게 저장되어 있어, 조회 계층에서 순서대로 정렬한다
    steps: [
      {
        id: 'step-002',
        name: '서류 확인',
        order: 2,
        description: '제출 서류의 누락 여부를 확인한다.',
        processId: 'process-001',
      },
      {
        id: 'step-001',
        name: '신청 접수',
        order: 1,
        description: '고객 신청 정보를 시스템에 등록한다.',
        processId: 'process-001',
      },
    ],
  },
  {
    id: 'process-002',
    name: '비공개 프로세스',
    slug: 'private-process',
    overview: '공개되지 않은 프로세스 개요이다.',
    isPublic: false,
    relatedTerms: [],
    relatedConcepts: [],
    steps: [],
  },
]
