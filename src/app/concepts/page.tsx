import { EmptyState } from '@/components/common/empty-state'
import type { Metadata } from 'next'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { notionWikiRepository } from '@/lib/data/notion-repository'

// F004: 업무 개념 목록 (Notion 데이터 기반, Task 016에서 전환)
export const metadata: Metadata = {
  title: '업무 개념',
  description: '여신 업무의 개념과 요약 목록입니다.',
}

export default async function ConceptsPage() {
  const concepts = await notionWikiRepository.getConcepts()

  return (
    <Container className="py-16">
      <PageHeader
        title="업무 개념"
        description="여신 업무의 개념과 요약 목록입니다."
      />
      {/* 공개 항목이 없으면 빈 상태 안내 표시 */}
      {concepts.length === 0 ? (
        <div className="mt-8">
          <EmptyState message="공개된 업무 개념이 없습니다." />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {concepts.map(concept => (
            <ItemListCard
              key={concept.id}
              name={concept.name}
              summary={concept.summary}
              href={`/concepts/${concept.slug}`}
            />
          ))}
        </div>
      )}
    </Container>
  )
}
