import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/layout/container'

// F012: 존재하지 않거나 비공개인 항목 접근 시 안내
export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="text-2xl font-bold">요청하신 항목을 찾을 수 없습니다</h1>
      <p className="text-muted-foreground">
        주소가 잘못되었거나 공개되지 않은 항목입니다.
      </p>
      <Button asChild>
        <Link href="/">홈으로 이동</Link>
      </Button>
    </Container>
  )
}
