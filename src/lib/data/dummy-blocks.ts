import type { Block } from '@/types/block'

// 본문 블록 더미 데이터 (Task 006 전용)
// Task 018에서 Notion 블록 데이터로 교체된다. 5종 블록과 범위 밖 블록을 모두 포함한다

export const DUMMY_BLOCKS: Block[] = [
  { type: 'heading', level: 2, text: '개요' },
  {
    type: 'paragraph',
    text: '담보인정비율은 담보 가치 대비 대출 금액의 비율로, 대출 심사에서 위험을 가늠하는 기준으로 사용된다.',
  },
  { type: 'heading', level: 3, text: '산정 항목' },
  {
    type: 'list',
    ordered: false,
    items: ['담보 감정가', '대출 신청 금액', '선순위 채권 금액'],
  },
  {
    type: 'list',
    ordered: true,
    items: ['감정가 확인', '선순위 채권 차감', '비율 계산'],
  },
  {
    type: 'table',
    headers: ['구분', '기준', '비고'],
    rows: [
      ['우량', '60% 이하', '일반 심사'],
      ['보통', '60% 초과 80% 이하', '추가 서류 확인'],
      ['주의', '80% 초과', '심사역 검토 필요'],
    ],
  },
  {
    type: 'image',
    url: 'https://placehold.co/600x300/png?text=LTV+Chart',
    caption: '담보인정비율 산정 흐름 예시',
  },
  { type: 'unsupported', originalType: 'code' },
]
