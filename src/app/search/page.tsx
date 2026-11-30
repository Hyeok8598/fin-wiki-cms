import { Container } from '@/components/layout/container'

// F009: 키워드 검색 결과 골격 (검색 폼은 Task 012, 데이터 연동은 Task 019에서 구현)
export default function SearchPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">검색 결과</h1>
      <p className="text-muted-foreground mt-4">검색 기능은 준비 중입니다.</p>
    </Container>
  )
}
