'use client'

import { useEffect } from 'react'

import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'

type ErrorPageProps = {
  error: Error & { digest?: string }
  reset: () => void
}

// 페이지 렌더링 중 발생한 오류를 기록하고 재시도를 안내한다
// 오류 내용은 화면에 보여주지 않으며, 서버 로그와 연결할 수 있도록 digest만 남긴다
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('[app-error]', error.digest ?? '식별자 없음')
  }, [error])

  return (
    <Container className="flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="text-2xl font-bold">문제가 발생했습니다</h1>
      <p className="text-muted-foreground">
        잠시 후 다시 시도해 주세요. 문제가 계속되면 관리자에게 알려 주세요.
      </p>
      <Button onClick={reset}>다시 시도</Button>
    </Container>
  )
}
