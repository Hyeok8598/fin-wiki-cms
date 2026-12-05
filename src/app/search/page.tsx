import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { SearchForm } from '@/components/wiki/search-form'
import { SearchResultSection } from '@/components/wiki/search-result-section'
import { wikiRepository } from '@/lib/data/wiki-repository'

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

type SearchableItem = {
  name: string
  slug: string
}

// 이름 또는 본문(정의/요약/개요)에 검색어가 포함된 항목만 골라 결과 링크 형태로 바꾼다
function toSearchResults<T extends SearchableItem>(
  items: T[],
  basePath: string,
  keyword: string,
  getBody: (item: T) => string
) {
  return items
    .filter(item => {
      const haystack = `${item.name} ${getBody(item)}`.toLowerCase()
      return haystack.includes(keyword)
    })
    .map(item => ({ name: item.name, href: `${basePath}/${item.slug}` }))
}

// F009: 키워드 검색 결과 (현재는 더미 데이터 기준 프리뷰, Task 019에서 Notion 데이터로 교체)
// 예: /search?q=담보
export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams
  const query = (q ?? '').trim()
  const keyword = query.toLowerCase()

  if (!keyword) {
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

  const [terms, concepts, processes] = await Promise.all([
    wikiRepository.getTerms(),
    wikiRepository.getConcepts(),
    wikiRepository.getProcesses(),
  ])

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
          items={toSearchResults(terms, '/terms', keyword, t => t.definition)}
        />
        <SearchResultSection
          title="업무 개념"
          items={toSearchResults(
            concepts,
            '/concepts',
            keyword,
            c => c.summary
          )}
        />
        <SearchResultSection
          title="업무 프로세스"
          items={toSearchResults(
            processes,
            '/processes',
            keyword,
            p => p.overview
          )}
        />
      </div>
    </Container>
  )
}
