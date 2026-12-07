'use client'

import { useState } from 'react'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { MainNav } from '@/components/navigation/main-nav'
import { MobileNav } from '@/components/navigation/mobile-nav'
import { Container } from '@/components/layout/container'
import { ThemeToggle } from '@/components/theme-toggle'
import { SearchForm } from '@/components/wiki/search-form'
import { AdminSessionControls } from '@/components/admin/admin-session-controls'
import { useAdminSession } from '@/lib/auth/use-admin-session'

// 헤더 반응형 기준은 CSS breakpoint(md, 768px 이상이 데스크톱)로만 나눈다
// JS 미디어 쿼리는 첫 렌더에 값이 없어 모바일에서 데스크톱 메뉴가 잠깐 보이는 문제가 있어 사용하지 않는다
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useAdminSession()

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* 로고 및 데스크톱 내비게이션 */}
          <div className="flex min-w-0 items-center gap-6">
            <Link href="/" className="flex shrink-0 items-center space-x-2">
              <span className="text-xl font-bold">fin-wiki-cms</span>
            </Link>

            <div className="hidden md:block">
              <MainNav isAdmin={isAdmin} />
            </div>
          </div>

          {/* 우측 영역 */}
          <div className="flex shrink-0 items-center gap-4">
            {/* 데스크톱 검색창 (F009, F011): 모바일은 /search 페이지에서 검색한다 */}
            <div className="hidden w-64 md:block">
              <SearchForm />
            </div>

            {/* 관리자 로그인 상태에서만 보이는 버튼 (데스크톱) */}
            <div className="hidden md:block">
              <AdminSessionControls
                isAdmin={isAdmin}
                onSessionEnd={() => setIsAdmin(false)}
              />
            </div>

            <ThemeToggle />

            {/* 모바일 메뉴 버튼 (md 미만에서만 표시) */}
            <div className="md:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">메뉴 열기</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  {/* 스크린 리더용 제목과 설명 (화면에는 표시하지 않음) */}
                  <SheetHeader className="sr-only">
                    <SheetTitle>메뉴</SheetTitle>
                    <SheetDescription>사이트 메뉴 목록</SheetDescription>
                  </SheetHeader>
                  <MobileNav
                    onClose={() => setMobileMenuOpen(false)}
                    isAdmin={isAdmin}
                    onAdminSessionEnd={() => setIsAdmin(false)}
                  />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </Container>
    </header>
  )
}
