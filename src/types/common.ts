// 조회 공개 범위: public은 공개 항목만, all은 비공개 항목까지 포함한다 (관리자 전용)
export type ContentVisibility = 'public' | 'all'

// 관계 속성(relation)으로 연결된 항목의 참조 정보
// Notion relation은 페이지 ID만 제공하므로, 목록과 링크 표시를 위해 슬러그와 이름을 함께 둔다
export type RelatedItem = {
  id: string
  slug: string
  name: string
}
