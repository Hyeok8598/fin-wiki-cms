import { Container } from '@/components/layout/container'

// F004: 업무 개념 목록 골격 (데이터 연동은 Task 009, 016에서 구현)
export default function ConceptsPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">업무 개념</h1>
      <p className="text-muted-foreground mt-4">
        업무 개념 목록은 준비 중입니다.
      </p>
    </Container>
  )
}
