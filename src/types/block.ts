// 본문 블록 (Notion 페이지 본문의 블록 중 MVP 범위 5종 + 범위 밖 자리 표시)
// type 필드로 구분하는 유니온 타입이며, 렌더러는 type으로 분기한다

export type HeadingBlock = {
  type: 'heading'
  level: 1 | 2 | 3
  text: string
}

export type ParagraphBlock = {
  type: 'paragraph'
  text: string
}

export type ListBlock = {
  type: 'list'
  ordered: boolean
  items: string[]
}

export type TableBlock = {
  type: 'table'
  headers: string[]
  rows: string[][]
}

export type ImageBlock = {
  type: 'image'
  url: string
  caption: string
}

// MVP 범위 밖 블록 (예: 코드, callout, 토글 등)
// 내용은 표시하지 않고 자리 표시만 남긴다
export type UnsupportedBlock = {
  type: 'unsupported'
  // 원본 블록 종류 이름 (안내 문구에 사용)
  originalType: string
}

export type Block =
  | HeadingBlock
  | ParagraphBlock
  | ListBlock
  | TableBlock
  | ImageBlock
  | UnsupportedBlock
