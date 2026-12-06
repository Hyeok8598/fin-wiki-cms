import type { Metadata } from 'next'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { SearchForm } from '@/components/wiki/search-form'
import { SearchResultSection } from '@/components/wiki/search-result-section'
import { notionWikiRepository } from '@/lib/data/notion-repository'
import type { RelatedItem } from '@/types/common'

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

// 검색 결과 항목을 결과 링크 형태(이름, 상세 경로)로 바꾼다
function toResultItems(items: RelatedItem[], basePath: string) {
  return items.map(item => ({
    name: item.name,
    href: `${basePath}/${item.slug}`,
  }))
}

// 검색 결과 URL은 색인하지 않는다 (쿼리마다 내용이 달라 중복 페이지가 많아짐)
export const metadata: Metadata = {
  title: '검색 결과',
  description: '용어, 개념, 프로세스를 키워드로 검색합니다.',
  robots: { index: false },
}

// F009: 키워드 검색 결과 (Notion 데이터 기준, 이름 필드만 검색한다)
// 예: /search?q=담보
export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams
  const query = (q ?? '').trim()

  if (!query) {
    return (
      <Container className="py-16">
        <PageHeader
          title="검색 결과"
          description="용어, 개념, 프로세스를 키워드로 검색할 수 있습니다."
        />
        <div className="mt-6 max-w-md">
          <SearchForm
            errorMessage={
              q !== undefined ? '검색어를 입력해 주세요.' : undefined
            }
          />
        </div>
      </Container>
    )
  }

  const { terms, concepts, processes } =
    await notionWikiRepository.searchByName(query)

  return (
    <Container className="py-16">
      <PageHeader
        title="검색 결과"
        description={`"${query}" 검색 결과입니다.`}
      />
      <div className="mt-6 max-w-md">
        <SearchForm defaultValue={query} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <SearchResultSection
          title="용어"
          items={toResultItems(terms, '/terms')}
        />
        <SearchResultSection
          title="업무 개념"
          items={toResultItems(concepts, '/concepts')}
        />
        <SearchResultSection
          title="업무 프로세스"
          items={toResultItems(processes, '/processes')}
        />
      </div>
    </Container>
  )
}
