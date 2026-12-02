import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { CategoryCard } from '@/components/wiki/category-card'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { ProcessStepList } from '@/components/wiki/process-step-list'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { SearchResultSection } from '@/components/wiki/search-result-section'
import { wikiRepository } from '@/lib/data/wiki-repository'
import { env } from '@/lib/env'
import type { RelatedItem } from '@/types/common'

// 프리뷰 전용 샘플: 더미 데이터에는 관계 항목이 없어 "있음" 상태를 보여주기 위해 둔다
const SAMPLE_RELATED_ITEMS: RelatedItem[] = [
  { id: 'sample-001', slug: 'ltv', name: '담보인정비율' },
  { id: 'sample-002', slug: 'credit-rating', name: '신용등급' },
]

// 프리뷰 전용 샘플: 검색 결과 유형별 항목
const SAMPLE_SEARCH_ITEMS = [
  { name: '담보인정비율', href: '/terms/ltv' },
  { name: '여신 심사', href: '/concepts/credit-review' },
]

// 개발 전용 컴포넌트 프리뷰 페이지
// 운영 환경에서는 노출하지 않도록 notFound()로 차단한다
export default async function ComponentsPreviewPage() {
  if (env.NODE_ENV === 'production') {
    notFound()
  }

  const [terms, processes] = await Promise.all([
    wikiRepository.getTerms(),
    wikiRepository.getProcesses(),
  ])
  const sampleProcess =
    await wikiRepository.getProcessBySlug('loan-application')

  return (
    <Container className="py-10">
      <PageHeader
        title="컴포넌트 프리뷰"
        description="더미 데이터로 핵심 기능 컴포넌트를 확인하는 개발 전용 페이지입니다."
      />

      <div className="space-y-12">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">홈 카테고리 카드 (F001)</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <CategoryCard
              title="용어"
              description="여신 업무의 금융 용어를 찾아봅니다."
              href="/terms"
            />
            <CategoryCard
              title="업무 개념"
              description="업무 개념과 요약을 확인합니다."
              href="/concepts"
            />
            <CategoryCard
              title="업무 프로세스"
              description="업무 절차와 단계를 살펴봅니다."
              href="/processes"
            />
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            목록 항목 카드 (F002, F004, F006)
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {terms.map(term => (
              <ItemListCard
                key={term.id}
                name={term.name}
                summary={term.definition}
                href={`/terms/${term.slug}`}
              />
            ))}
            {processes.map(process => (
              <ItemListCard
                key={process.id}
                name={process.name}
                summary={process.overview}
                href={`/processes/${process.slug}`}
              />
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">관련 항목 링크 (F010)</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">관련 항목 있음</p>
              <RelatedItemLinks
                items={SAMPLE_RELATED_ITEMS}
                basePath="/terms"
              />
            </div>
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">관련 항목 없음</p>
              <RelatedItemLinks items={[]} basePath="/terms" />
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">프로세스 단계 목록 (F007)</h2>
          {sampleProcess && <ProcessStepList steps={sampleProcess.steps} />}
          <p className="text-muted-foreground text-sm">단계 없음 상태</p>
          <ProcessStepList steps={[]} />
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">검색 결과 섹션 (F009)</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <SearchResultSection title="용어" items={SAMPLE_SEARCH_ITEMS} />
            <SearchResultSection title="업무 프로세스" items={[]} />
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">찾을 수 없음 안내 (F012)</h2>
          <EmptyState
            message="요청하신 항목을 찾을 수 없습니다. 주소가 잘못되었거나 공개되지 않은 항목입니다."
            action={
              <Button asChild>
                <Link href="/">홈으로 이동</Link>
              </Button>
            }
          />
        </section>
      </div>
    </Container>
  )
}
