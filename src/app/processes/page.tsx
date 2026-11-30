import { Container } from '@/components/layout/container'

// F006: 업무 프로세스 목록 골격 (데이터 연동은 Task 009, 017에서 구현)
export default function ProcessesPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">업무 프로세스</h1>
      <p className="text-muted-foreground mt-4">
        업무 프로세스 목록은 준비 중입니다.
      </p>
    </Container>
  )
}
