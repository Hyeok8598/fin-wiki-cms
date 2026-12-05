import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ProcessStepList } from '@/components/wiki/process-step-list'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { notionWikiRepository } from '@/lib/data/notion-repository'
import { getPageBlocks } from '@/lib/notion/blocks'
import { BlockRenderer } from '@/components/blocks/block-renderer'

interface ProcessDetailPageProps {
  params: Promise<{ slug: string }>
}

// F007, F008: 업무 프로세스 상세 (Notion 데이터와 본문 블록 기반, Task 017·018에서 전환)
export default async function ProcessDetailPage({
  params,
}: ProcessDetailPageProps) {
  const { slug } = await params
  const process = await notionWikiRepository.getProcessBySlug(slug)
  if (!process) notFound()

  // 본문은 공개가 확인된 항목의 페이지에서만 가져온다
  const blocks = await getPageBlocks(process.id)

  return (
    <Container className="py-16">
      <PageHeader title={process.name} description={process.overview} />

      {blocks.length > 0 && (
        <section className="mt-8">
          <BlockRenderer blocks={blocks} />
        </section>
      )}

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
