import type { Metadata } from 'next'

import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { notionWikiRepository } from '@/lib/data/notion-repository'

export const metadata: Metadata = {
  title: '용어',
  description: '여신 업무의 금융 용어 목록입니다.',
}

// F002: 용어 목록 (Notion 데이터 기반, Task 015에서 전환)
export default async function TermsPage() {
  const terms = await notionWikiRepository.getTerms()

  return (
    <Container className="py-16">
      <PageHeader
        title="용어"
        description="여신 업무의 금융 용어 목록입니다."
      />
      {/* 공개 항목이 없으면 빈 상태 안내 표시 */}
      {terms.length === 0 ? (
        <div className="mt-8">
          <EmptyState message="공개된 용어가 없습니다." />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {terms.map(term => (
            <ItemListCard
              key={term.id}
              name={term.name}
              summary={term.definition}
              href={`/terms/${term.slug}`}
            />
          ))}
        </div>
      )}
    </Container>
  )
}
