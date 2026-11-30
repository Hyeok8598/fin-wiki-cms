import { Container } from '@/components/layout/container'

interface ConceptDetailPageProps {
  params: Promise<{ slug: string }>
}

// F005: 업무 개념 상세 골격 (데이터 연동은 Task 010, 016에서 구현)
export default async function ConceptDetailPage({
  params,
}: ConceptDetailPageProps) {
  const { slug } = await params

  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">업무 개념 상세</h1>
      <p className="text-muted-foreground mt-4">항목 식별자: {slug}</p>
    </Container>
  )
}
