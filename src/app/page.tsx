import { Container } from '@/components/layout/container'
import { CategoryCard } from '@/components/wiki/category-card'

// F001: 홈 카테고리 카드 (현재는 더미 데이터 기반 프리뷰)
export default function Home() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">fin-wiki-cms</h1>
      <p className="text-muted-foreground mt-4">
        여신 업무의 금융 용어, 업무 개념, 업무 프로세스를 한곳에서 탐색할 수
        있는 위키입니다.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <CategoryCard
          title="용어"
          description="여신 업무의 금융 용어를 찾아봅니다."
          href="/terms"
        />
        <CategoryCard
          title="업무 개념"
          description="업무 개념과 요약을 확인합니다."
          href="/concepts"
        />
        <CategoryCard
          title="업무 프로세스"
          description="업무 절차와 단계를 살펴봅니다."
          href="/processes"
        />
      </div>
    </Container>
  )
}
