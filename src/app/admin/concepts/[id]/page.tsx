import { notFound } from 'next/navigation'

import { VisibilityBadge } from '@/components/admin/visibility-badge'
import { BlockRenderer } from '@/components/blocks/block-renderer'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { RelatedItemLinks } from '@/components/wiki/related-item-links'
import { requireAdmin } from '@/lib/auth/admin-session'
import { getAdminConceptById } from '@/lib/data/admin-repository'
import { getPageBlocks } from '@/lib/notion/blocks'

interface AdminConceptDetailPageProps {
  params: Promise<{ id: string }>
}

// 관리자 업무 개념 상세: 비공개 항목도 보여주며, 관련 항목 링크는 관리자 상세로 이어진다
export default async function AdminConceptDetailPage({
  params,
}: AdminConceptDetailPageProps) {
  await requireAdmin()
  const { id } = await params
  const concept = await getAdminConceptById(id)
  if (!concept) notFound()

  // 관리자 검증을 통과한 뒤에만 본문을 가져온다
  const blocks = await getPageBlocks(concept.id)

  return (
    <Container className="py-16">
      <PageHeader title={concept.name} description={concept.summary}>
        <div>
          <VisibilityBadge isPublic={concept.isPublic} />
        </div>
      </PageHeader>

      {blocks.length > 0 && (
        <section className="mt-8">
          <BlockRenderer blocks={blocks} />
        </section>
      )}

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 용어</h2>
        <RelatedItemLinks
          items={concept.relatedTerms}
          hrefOf={item => `/admin/terms/${item.id}`}
        />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 업무 개념</h2>
        <RelatedItemLinks
          items={concept.relatedConcepts}
          hrefOf={item => `/admin/concepts/${item.id}`}
        />
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">관련 업무 프로세스</h2>
        <RelatedItemLinks
          items={concept.linkedProcesses}
          hrefOf={item => `/admin/processes/${item.id}`}
        />
      </section>
    </Container>
  )
}
