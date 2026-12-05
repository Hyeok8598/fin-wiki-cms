import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { wikiRepository } from '@/lib/data/wiki-repository'

// F006: 업무 프로세스 목록 (현재는 더미 데이터 기반 프리뷰, Task 009, 017에서 Notion 데이터로 교체)
export default async function ProcessesPage() {
  const processes = await wikiRepository.getProcesses()

  return (
    <Container className="py-16">
      <PageHeader
        title="업무 프로세스"
        description="여신 업무의 절차 목록입니다."
      />
      {/* 공개 항목이 없으면 빈 상태 안내 표시 */}
      {processes.length === 0 ? (
        <div className="mt-8">
          <EmptyState message="공개된 업무 프로세스가 없습니다." />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {processes.map(process => (
            <ItemListCard
              key={process.id}
              name={process.name}
              summary={process.overview}
              href={`/processes/${process.slug}`}
            />
          ))}
        </div>
      )}
    </Container>
  )
}
