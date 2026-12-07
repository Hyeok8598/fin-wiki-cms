import { notFound } from 'next/navigation'

import { VisibilityBadge } from '@/components/admin/visibility-badge'
import { BlockRenderer } from '@/components/blocks/block-renderer'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { requireAdmin } from '@/lib/auth/admin-session'
import { getAdminTermById } from '@/lib/data/admin-repository'
import { getPageBlocks } from '@/lib/notion/blocks'

interface AdminTermDetailPageProps {
  params: Promise<{ id: string }>
}

// 관리자 용어 상세: 비공개 항목도 보여주며, 관련 항목 링크는 관리자 상세로 이어진다
export default async function AdminTermDetailPage({
  params,
}: AdminTermDetailPageProps) {
  await requireAdmin()
  const { id } = await params
  const term = await getAdminTermById(id)
  if (!term) notFound()

  // 관리자 검증을 통과한 뒤에만 본문을 가져온다
  const blocks = await getPageBlocks(term.id)

  return (
    <Container className="py-16">
      <PageHeader title={term.name} description={term.englishName}>
        <div>
          <VisibilityBadge isPublic={term.isPublic} />
        </div>
      </PageHeader>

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
        <RelatedItemLinks
          items={term.relatedTerms}
          hrefOf={item => `/admin/terms/${item.id}`}
        />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 업무 개념</h2>
        <RelatedItemLinks
          items={term.relatedConcepts}
          hrefOf={item => `/admin/concepts/${item.id}`}
        />
      </section>
    </Container>
  )
}
