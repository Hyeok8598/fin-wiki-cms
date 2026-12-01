// 관계 속성(relation)으로 연결된 항목의 참조 정보
// Notion relation은 페이지 ID만 제공하므로, 목록과 링크 표시를 위해 슬러그와 이름을 함께 둔다
export type RelatedItem = {
  id: string
  slug: string
  name: string
}
