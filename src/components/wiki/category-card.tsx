import Link from 'next/link'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type CategoryCardProps = {
  title: string
  description: string
  // 카드 클릭 시 이동할 목록 경로
  href: string
}

// 홈 카테고리 카드 (F001): 용어, 업무 개념, 업무 프로세스 목록으로 진입
export function CategoryCard({ title, description, href }: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="focus-visible:ring-ring/50 block rounded-xl focus-visible:ring-[3px] focus-visible:outline-none"
    >
      <Card className="hover:border-primary h-full transition-colors">
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className="text-primary text-sm font-medium">바로가기 →</span>
        </CardContent>
      </Card>
    </Link>
  )
}
