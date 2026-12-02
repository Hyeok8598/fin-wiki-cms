import type { UnsupportedBlock as UnsupportedBlockData } from '@/types/block'

// 범위 밖 블록 자리 표시
// MVP에서 지원하지 않는 블록은 내용을 그리지 않고 안내 문구만 남긴다
export function UnsupportedBlock({ originalType }: UnsupportedBlockData) {
  return (
    <div className="text-muted-foreground my-3 rounded-md border border-dashed p-3 text-sm">
      지원하지 않는 블록입니다 ({originalType})
    </div>
  )
}
