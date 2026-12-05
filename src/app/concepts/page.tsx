import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { wikiRepository } from '@/lib/data/wiki-repository'

// F004: 업무 개념 목록 (현재는 더미 데이터 기반 프리뷰, Task 009, 016에서 Notion 데이터로 교체)
export default async function ConceptsPage() {
  const concepts = await wikiRepository.getConcepts()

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
