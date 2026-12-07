import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { VisibilityBadge } from '@/components/admin/visibility-badge'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { requireAdmin } from '@/lib/auth/admin-session'
import { getAdminTerms } from '@/lib/data/admin-repository'

// 관리자 용어 목록: 공개·비공개 항목을 모두 보여주고 공개 상태를 배지로 표시한다
export default async function AdminTermsPage() {
  await requireAdmin()
  const terms = await getAdminTerms()

  return (
    <Container className="py-16">
      <PageHeader
        title="용어 (관리자)"
        description="비공개 항목을 포함한 전체 용어 목록입니다."
      />
      {terms.length === 0 ? (
        <div className="mt-8">
          <EmptyState message="등록된 용어가 없습니다." />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {terms.map(term => (
            <ItemListCard
              key={term.id}
              name={term.name}
              summary={term.definition}
              href={`/admin/terms/${term.id}`}
              badge={<VisibilityBadge isPublic={term.isPublic} />}
            />
          ))}
        </div>
      )}
    </Container>
  )
}
