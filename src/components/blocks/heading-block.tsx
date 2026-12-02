import type { HeadingBlock as HeadingBlockData } from '@/types/block'

// 제목 블록
// 페이지 제목(h1)과 중복되지 않도록 본문 제목은 h2 또는 h3으로만 표시한다
const LEVEL_CLASSES = {
  1: 'text-2xl font-bold tracking-tight',
  2: 'text-xl font-semibold tracking-tight',
  3: 'text-lg font-semibold',
} as const

export function HeadingBlock({ level, text }: HeadingBlockData) {
  const className = `mt-8 mb-3 ${LEVEL_CLASSES[level]}`

  if (level === 3) return <h3 className={className}>{text}</h3>
  return <h2 className={className}>{text}</h2>
}
