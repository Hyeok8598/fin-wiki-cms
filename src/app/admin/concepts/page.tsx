import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { VisibilityBadge } from '@/components/admin/visibility-badge'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { requireAdmin } from '@/lib/auth/admin-session'
import { getAdminConcepts } from '@/lib/data/admin-repository'

// 관리자 업무 개념 목록: 공개·비공개 항목을 모두 보여주고 공개 상태를 배지로 표시한다
export default async function AdminConceptsPage() {
  await requireAdmin()
  const concepts = await getAdminConcepts()

  return (
    <Container className="py-16">
      <PageHeader
        title="업무 개념 (관리자)"
        description="비공개 항목을 포함한 전체 업무 개념 목록입니다."
      />
      {concepts.length === 0 ? (
        <div className="mt-8">
          <EmptyState message="등록된 업무 개념이 없습니다." />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {concepts.map(concept => (
            <ItemListCard
              key={concept.id}
              name={concept.name}
              summary={concept.summary}
              href={`/admin/concepts/${concept.id}`}
              badge={<VisibilityBadge isPublic={concept.isPublic} />}
            />
          ))}
        </div>
      )}
    </Container>
  )
}
