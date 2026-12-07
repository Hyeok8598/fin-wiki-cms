'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

// 관리자 세션 상태를 서버(/admin/session)에서 가져온다
// 페이지를 이동할 때마다 다시 확인해, 로그인 직후에도 메뉴와 버튼이 바뀌도록 한다
export function useAdminSession(): [boolean, (value: boolean) => void] {
  const pathname = usePathname()
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    let isActive = true

    fetch('/admin/session', { cache: 'no-store' })
      .then(response =>
        response.ok ? response.json() : { authenticated: false }
      )
      .then((data: { authenticated: boolean }) => {
        if (isActive) setIsAdmin(data.authenticated)
      })
      .catch(() => {
        if (isActive) setIsAdmin(false)
      })

    return () => {
      isActive = false
    }
  }, [pathname])

  return [isAdmin, setIsAdmin]
}
