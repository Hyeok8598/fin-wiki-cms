import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { wikiRepository } from '@/lib/data/wiki-repository'

interface ConceptDetailPageProps {
  params: Promise<{ slug: string }>
}

// F005: 업무 개념 상세 (현재는 더미 데이터 기반 프리뷰, Task 010, 016에서 교체)
export default async function ConceptDetailPage({
  params,
}: ConceptDetailPageProps) {
  const { slug } = await params
  const concept = await wikiRepository.getConceptBySlug(slug)
  if (!concept) notFound()

  return (
    <Container className="py-16">
      <PageHeader title={concept.name} description={concept.summary} />

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 용어</h2>
        <RelatedItemLinks items={concept.relatedTerms} basePath="/terms" />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 업무 개념</h2>
        <RelatedItemLinks
          items={concept.relatedConcepts}
          basePath="/concepts"
        />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 업무 프로세스</h2>
        <RelatedItemLinks
          items={concept.linkedProcesses}
          basePath="/processes"
        />
      </section>
    </Container>
  )
}
