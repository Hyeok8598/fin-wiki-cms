// 프로세스 단계 (Notion 프로세스 단계 DB)
// 공개 여부 속성은 두지 않는다. 소속 프로세스의 공개 여부를 따른다 (PRD 데이터 모델)
export type ProcessStep = {
  id: string
  name: string
  // 단계 순서 (정렬 기준)
  order: number
  description: string
  // 소속 업무 프로세스 ID
  processId: string
}
