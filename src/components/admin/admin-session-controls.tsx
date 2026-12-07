'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useTransition } from 'react'

import { endAdminSession } from '@/app/admin/actions'
import { Button } from '@/components/ui/button'

interface AdminSessionControlsProps {
  // 관리자 세션 여부 (헤더에서 확인한 상태를 받는다)
  isAdmin: boolean
  // 로그아웃 후 상태를 갱신하도록 상위 컴포넌트에 알린다
  onSessionEnd: () => void
  // 메뉴 시트에서 쓸 때 링크를 누르면 시트를 닫는다
  onNavigate?: () => void
}

// 헤더와 모바일 메뉴의 관리자 전용 버튼 (관리자 세션일 때만 표시)
// 로그아웃은 이 버튼 하나로만 처리한다 (관리자 화면에서는 로그인 화면으로 이동)
export function AdminSessionControls({
  isAdmin,
  onSessionEnd,
  onNavigate,
}: AdminSessionControlsProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const isAdminPage = pathname.startsWith('/admin')

  if (!isAdmin) return null

  return (
    <div className="flex items-center gap-2">
      {/* 이미 관리자 화면이면 이동 버튼은 숨긴다 */}
      {!isAdminPage && (
        <Button asChild variant="outline" size="sm">
          <Link href="/admin" onClick={onNavigate}>
            관리자 화면
          </Link>
        </Button>
      )}
      <Button
        variant="ghost"
        size="sm"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            await endAdminSession()
            onSessionEnd()
            if (isAdminPage) router.replace('/admin/login')
          })
        }
      >
        로그아웃
      </Button>
    </div>
  )
}
