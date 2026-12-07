import type { Metadata } from 'next'

// 관리자 화면은 검색 엔진에 노출하지 않는다
export const metadata: Metadata = {
  title: '관리자',
  robots: { index: false, follow: false },
}

// 관리자 공통 레이아웃: 관리자 모드 배너만 표시한다
// 로그아웃은 헤더 버튼으로 처리하며, 인증 검증은 각 page에서 requireAdmin()으로 수행한다
export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex flex-col">
      <div
        role="status"
        className="border-b bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-100"
      >
        관리자 모드: 비공개 항목이 포함된 화면입니다.
      </div>

      {children}
    </div>
  )
}
