// Notion 데이터베이스 속성명 매핑
// 키는 타입 필드명, 값은 Notion 속성의 실제 이름(한글)이다
// 환경 변수: 용어 NOTION_TERM_DB_ID, 업무 개념 NOTION_CONCEPT_DB_ID,
//           업무 프로세스 NOTION_PROCESS_DB_ID, 프로세스 단계 NOTION_PROCESS_STEP_DB_ID

// Notion 속성 종류 (속성 이름과 타입이 맞는지 확인할 때 사용)
export const NOTION_PROPERTY_KINDS = {
  title: 'title',
  richText: 'rich_text',
  number: 'number',
  checkbox: 'checkbox',
  relation: 'relation',
} as const

export const TERM_PROPERTIES = {
  name: '용어명', // title
  englishName: '영문명', // rich_text
  slug: '슬러그', // rich_text
  definition: '정의', // rich_text
  isPublic: '공개 여부', // checkbox
  relatedTerms: '관련 용어', // relation
  relatedConcepts: '관련 개념', // relation
  linkedConcepts: '업무 개념', // relation (역방향)
  linkedProcesses: '업무 프로세스', // relation (역방향)
} as const

export const CONCEPT_PROPERTIES = {
  name: '개념명', // title
  slug: '슬러그', // rich_text
  summary: '요약', // rich_text
  isPublic: '공개 여부', // checkbox
  relatedTerms: '관련 용어', // relation
  relatedConcepts: '관련 개념', // relation (양방향)
  reverseRelatedConcepts: '업무 개념에 다시 관계됨', // relation (역방향)
  linkedProcesses: '업무 프로세스', // relation (역방향)
} as const

export const PROCESS_PROPERTIES = {
  name: '프로세스명', // title
  slug: '슬러그', // rich_text
  overview: '개요', // rich_text
  isPublic: '공개 여부', // checkbox
  relatedTerms: '관련 용어', // relation
  relatedConcepts: '관련 개념', // relation
  steps: '프로세스 단계', // relation (역방향)
} as const

export const PROCESS_STEP_PROPERTIES = {
  name: '단계명', // title
  order: '순서', // number
  description: '설명', // rich_text
  processId: '소속 프로세스', // relation
} as const
