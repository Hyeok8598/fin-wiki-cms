import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { notionWikiRepository } from '@/lib/data/notion-repository'
import { getPageBlocks } from '@/lib/notion/blocks'
import { BlockRenderer } from '@/components/blocks/block-renderer'

interface TermDetailPageProps {
  params: Promise<{ slug: string }>
}

// F003, F008: 용어 상세 (Notion 데이터와 본문 블록 기반, Task 015·018에서 전환)
export default async function TermDetailPage({ params }: TermDetailPageProps) {
  const { slug } = await params
  const term = await notionWikiRepository.getTermBySlug(slug)
  if (!term) notFound()

  // 본문은 공개가 확인된 항목의 페이지에서만 가져온다
  const blocks = await getPageBlocks(term.id)

  return (
    <Container className="py-16">
      <PageHeader title={term.name} description={term.englishName} />

      <section className="mt-8 space-y-2">
        <h2 className="text-lg font-semibold">정의</h2>
        <p className="leading-7">{term.definition}</p>
      </section>

      {blocks.length > 0 && (
        <section className="mt-8">
          <BlockRenderer blocks={blocks} />
        </section>
      )}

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
