import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { notionWikiRepository } from '@/lib/data/notion-repository'
import { getPageBlocks } from '@/lib/notion/blocks'
import { BlockRenderer } from '@/components/blocks/block-renderer'
import { toMetaDescription } from '@/lib/site'

interface ConceptDetailPageProps {
  params: Promise<{ slug: string }>
}

// 개념 이름과 요약으로 페이지 제목과 설명을 만든다. 없는 항목은 찾을 수 없음으로 표시한다
export async function generateMetadata({
  params,
}: ConceptDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const concept = await notionWikiRepository.getConceptBySlug(slug)
  if (!concept) return { title: '찾을 수 없음', robots: { index: false } }

  return {
    title: concept.name,
    description: toMetaDescription(concept.summary),
  }
}

// F005, F008: 업무 개념 상세 (Notion 데이터와 본문 블록 기반, Task 016·018에서 전환)
export default async function ConceptDetailPage({
  params,
}: ConceptDetailPageProps) {
  const { slug } = await params
  const concept = await notionWikiRepository.getConceptBySlug(slug)
  if (!concept) notFound()

  // 본문은 공개가 확인된 항목의 페이지에서만 가져온다
  const blocks = await getPageBlocks(concept.id)

  return (
    <Container className="py-16">
      <PageHeader title={concept.name} description={concept.summary} />

      {blocks.length > 0 && (
        <section className="mt-8">
          <BlockRenderer blocks={blocks} />
        </section>
      )}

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
