import { EmptyState } from '@/components/common/empty-state'
import type { Metadata } from 'next'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { ItemListCard } from '@/components/wiki/item-list-card'
import { notionWikiRepository } from '@/lib/data/notion-repository'

// F006: 업무 프로세스 목록 (Notion 데이터 기반, Task 017에서 전환)
export const metadata: Metadata = {
  title: '업무 프로세스',
  description: '여신 업무의 절차 목록입니다.',
}

export default async function ProcessesPage() {
  const processes = await notionWikiRepository.getProcesses()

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
