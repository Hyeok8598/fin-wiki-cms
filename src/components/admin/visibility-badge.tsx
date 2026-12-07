import { Badge } from '@/components/ui/badge'

type VisibilityBadgeProps = {
  isPublic: boolean
}

// 공개 상태 배지 (관리자 화면 전용): 비공개 항목을 목록과 상세에서 바로 구분한다
export function VisibilityBadge({ isPublic }: VisibilityBadgeProps) {
  return isPublic ? (
    <Badge variant="secondary">공개</Badge>
  ) : (
    <Badge variant="destructive">비공개</Badge>
  )
}
