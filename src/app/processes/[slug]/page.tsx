import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ProcessStepList } from '@/components/wiki/process-step-list'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { wikiRepository } from '@/lib/data/wiki-repository'

interface ProcessDetailPageProps {
  params: Promise<{ slug: string }>
}

// F007: 업무 프로세스 상세 (현재는 더미 데이터 기반 프리뷰, Task 011, 017에서 교체)
export default async function ProcessDetailPage({
  params,
}: ProcessDetailPageProps) {
  const { slug } = await params
  const process = await wikiRepository.getProcessBySlug(slug)
  if (!process) notFound()

  return (
    <Container className="py-16">
      <PageHeader title={process.name} description={process.overview} />

      <section className="mt-8 space-y-4">
        <h2 className="text-lg font-semibold">진행 단계</h2>
        <ProcessStepList steps={process.steps} />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 용어</h2>
        <RelatedItemLinks items={process.relatedTerms} basePath="/terms" />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 업무 개념</h2>
        <RelatedItemLinks
          items={process.relatedConcepts}
          basePath="/concepts"
        />
      </section>
    </Container>
  )
}
