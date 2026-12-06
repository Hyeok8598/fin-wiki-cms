'use client'

import { useEffect } from 'react'

type GlobalErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

// 레이아웃까지 실패했을 때의 최후 안전망. 자체 html/body를 포함해야 한다
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('[global-error]', error.digest ?? '식별자 없음')
  }, [error])

  return (
    <html lang="ko">
      <body>
        <main style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
          <h1>문제가 발생했습니다</h1>
          <p>잠시 후 다시 시도해 주세요.</p>
          <button type="button" onClick={reset}>
            다시 시도
          </button>
        </main>
      </body>
    </html>
  )
}
