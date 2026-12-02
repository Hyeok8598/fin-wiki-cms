import type { ReactNode } from 'react'

import { Card, CardContent } from '@/components/ui/card'

type EmptyStateProps = {
  message: string
  // 안내 문구 아래에 놓을 행동 요소 (예: 홈으로 이동 버튼)
  action?: ReactNode
}

// 표시할 항목이 없을 때의 공통 안내 영역
export function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
        <p className="text-muted-foreground">{message}</p>
        {action}
      </CardContent>
    </Card>
  )
}
