import { NextResponse } from 'next/server'

import { hasAdminSession } from '@/lib/auth/admin-session'

// 현재 요청이 관리자 세션을 가지고 있는지만 돌려준다 (공개 화면 헤더의 버튼 표시용)
// 관리자 데이터는 포함하지 않으며, 응답은 캐시하지 않는다
export async function GET() {
  const authenticated = await hasAdminSession()

  return NextResponse.json(
    { authenticated },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
