import { Container } from '@/components/layout/container'

export default function Home() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">fin-wiki-cms</h1>
      <p className="text-muted-foreground mt-4">
        여신 업무의 금융 용어, 업무 개념, 업무 프로세스를 한곳에서 탐색할 수
        있는 위키입니다.
      </p>
      {/* 다음 단계: F001 홈 카테고리 카드 (용어 / 업무 개념 / 업무 프로세스) 구현 예정.
          각 목록 페이지 라우트가 생성된 뒤에 연결합니다. */}
    </Container>
  )
}
