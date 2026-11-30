import { Container } from '@/components/layout/container'

interface ProcessDetailPageProps {
  params: Promise<{ slug: string }>
}

// F007: 업무 프로세스 상세 골격 (데이터 연동은 Task 011, 017에서 구현)
export default async function ProcessDetailPage({
  params,
}: ProcessDetailPageProps) {
  const { slug } = await params

  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">업무 프로세스 상세</h1>
      <p className="text-muted-foreground mt-4">항목 식별자: {slug}</p>
    </Container>
  )
}
