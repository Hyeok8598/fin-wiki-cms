import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { wikiRepository } from '@/lib/data/wiki-repository'

// F002: 용어 목록 (현재는 더미 데이터 기반 프리뷰, Task 009, 015에서 Notion 데이터로 교체)
export default async function TermsPage() {
  const terms = await wikiRepository.getTerms()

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
