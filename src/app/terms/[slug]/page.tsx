import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { notionWikiRepository } from '@/lib/data/notion-repository'
import { getPageBlocks } from '@/lib/notion/blocks'
import { BlockRenderer } from '@/components/blocks/block-renderer'
import { toMetaDescription } from '@/lib/site'

interface TermDetailPageProps {
  params: Promise<{ slug: string }>
}

// 용어 이름과 정의로 페이지 제목과 설명을 만든다. 없는 항목은 찾을 수 없음으로 표시한다
export async function generateMetadata({
  params,
}: TermDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const term = await notionWikiRepository.getTermBySlug(slug)
  if (!term) return { title: '찾을 수 없음', robots: { index: false } }

  return {
    title: term.name,
    description: toMetaDescription(term.definition),
  }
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
