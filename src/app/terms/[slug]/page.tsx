import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { wikiRepository } from '@/lib/data/wiki-repository'

interface TermDetailPageProps {
  params: Promise<{ slug: string }>
}

// F003: 용어 상세 (현재는 더미 데이터 기반 프리뷰, Task 010, 015에서 교체)
export default async function TermDetailPage({ params }: TermDetailPageProps) {
  const { slug } = await params
  const term = await wikiRepository.getTermBySlug(slug)
  if (!term) notFound()

  return (
    <Container className="py-16">
      <PageHeader title={term.name} description={term.englishName} />

      <section className="mt-8 space-y-2">
        <h2 className="text-lg font-semibold">정의</h2>
        <p className="leading-7">{term.definition}</p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 용어</h2>
        <RelatedItemLinks items={term.relatedTerms} basePath="/terms" />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 업무 개념</h2>
        <RelatedItemLinks items={term.relatedConcepts} basePath="/concepts" />
      </section>
    </Container>
  )
}
