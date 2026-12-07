import Link from 'next/link'

import { EmptyState } from '@/components/common/empty-state'
import type { RelatedItem } from '@/types/common'

type RelatedItemLinksProps = {
  items: RelatedItem[]
  // 항목 상세 경로의 앞부분 (예: /terms, /concepts)
  // RelatedItem에는 대상 종류가 없으므로 호출하는 쪽에서 지정한다
  basePath?: string
  // 링크 경로를 직접 만들 때 사용 (예: 관리자 화면은 ID 기반 경로). 주어지면 basePath보다 우선한다
  hrefOf?: (item: RelatedItem) => string
  emptyMessage?: string
}

// 관련 항목 링크 목록 (F010): 항목이 없으면 빈 상태 안내를 표시한다
export function RelatedItemLinks({
  items,
  basePath,
  hrefOf,
  emptyMessage = '관련 항목이 없습니다.',
}: RelatedItemLinksProps) {
  if (items.length === 0) {
    return <EmptyState message={emptyMessage} />
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(item => (
        <li key={item.id}>
          <Link
            href={hrefOf ? hrefOf(item) : `${basePath}/${item.slug}`}
            className="text-primary hover:bg-accent inline-block rounded-md border px-3 py-1 text-sm transition-colors"
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}
