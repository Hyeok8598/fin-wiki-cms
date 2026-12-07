import Link from 'next/link'
import type { ReactNode } from 'react'

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type ItemListCardProps = {
  name: string
  // 목록에 보여줄 한 줄 요약 (정의문 또는 개요)
  summary: string
  // 상세 페이지 경로 (예: /terms/ltv)
  href: string
  // 이름 위에 놓을 부가 요소 (관리자 화면의 공개 상태 배지 등)
  badge?: ReactNode
}

// 목록 항목 카드 (F002, F004, F006): 이름과 요약을 보여주고 상세로 연결
export function ItemListCard({
  name,
  summary,
  href,
  badge,
}: ItemListCardProps) {
  return (
    <Link href={href} className="block rounded-xl focus-visible:outline-none">
      <Card className="hover:border-primary h-full transition-colors">
        <CardHeader>
          {badge && <div>{badge}</div>}
          <CardTitle className="text-base">{name}</CardTitle>
          <CardDescription className="line-clamp-2">{summary}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  )
}
