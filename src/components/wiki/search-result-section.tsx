import Link from 'next/link'

import { EmptyState } from '@/components/common/empty-state'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type SearchResultItem = {
  name: string
  // 상세 페이지 경로
  href: string
}

type SearchResultSectionProps = {
  // 결과 유형 이름 (예: 용어, 업무 개념, 업무 프로세스)
  title: string
  items: SearchResultItem[]
}

// 검색 결과의 유형별 섹션 (F009): 결과가 없으면 결과 없음 안내를 표시한다
export function SearchResultSection({
  title,
  items,
}: SearchResultSectionProps) {
  if (items.length === 0) {
    return <EmptyState message={`${title} 중 검색 결과가 없습니다.`} />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          {title} ({items.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map(item => (
            <li key={item.href}>
              <Link href={item.href} className="text-primary hover:underline">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
