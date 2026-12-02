import type { ParagraphBlock as ParagraphBlockData } from '@/types/block'

// 문단 블록
export function ParagraphBlock({ text }: ParagraphBlockData) {
  return <p className="my-3 leading-7">{text}</p>
}
