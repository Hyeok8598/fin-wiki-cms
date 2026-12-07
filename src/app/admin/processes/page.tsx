import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { VisibilityBadge } from '@/components/admin/visibility-badge'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { requireAdmin } from '@/lib/auth/admin-session'
import { getAdminProcesses } from '@/lib/data/admin-repository'

// 관리자 업무 프로세스 목록: 공개·비공개 항목을 모두 보여주고 공개 상태를 배지로 표시한다
export default async function AdminProcessesPage() {
  await requireAdmin()
  const processes = await getAdminProcesses()

  return (
    <Container className="py-16">
      <PageHeader
        title="업무 프로세스 (관리자)"
        description="비공개 항목을 포함한 전체 업무 프로세스 목록입니다."
      />
      {processes.length === 0 ? (
        <div className="mt-8">
          <EmptyState message="등록된 업무 프로세스가 없습니다." />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {processes.map(process => (
            <ItemListCard
              key={process.id}
              name={process.name}
              summary={process.overview}
              href={`/admin/processes/${process.id}`}
              badge={<VisibilityBadge isPublic={process.isPublic} />}
            />
          ))}
        </div>
      )}
    </Container>
  )
}
