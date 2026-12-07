'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { NAV_ITEMS, isActiveNavItem, resolveNavHref } from '@/config/navigation'
import { AdminSessionControls } from '@/components/admin/admin-session-controls'

interface MobileNavProps {
  onClose: () => void
  isAdmin: boolean
  onAdminSessionEnd: () => void
}

export function MobileNav({
  onClose,
  isAdmin,
  onAdminSessionEnd,
}: MobileNavProps) {
  const pathname = usePathname()

  return (
    <div className="flex flex-col space-y-3 pt-6">
      <div className="px-2">
        <h2 className="mb-2 px-2 text-lg font-semibold">메뉴</h2>
        <Separator className="mb-4" />
        <nav className="space-y-1">
          {NAV_ITEMS.map(item => {
            const href = resolveNavHref(item, isAdmin)
            const isActive = isActiveNavItem(pathname, href)

            return (
              <Link
                key={item.href}
                href={href}
                onClick={onClose}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block rounded-md px-2 py-1.5 text-sm leading-none font-medium no-underline transition-colors outline-none select-none',
                  isActive ? 'bg-accent text-accent-foreground' : ''
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </nav>
        {/* 관리자 로그인 상태에서만 보이는 버튼 (모바일) */}
        <div className="mt-4">
          <AdminSessionControls
            isAdmin={isAdmin}
            onSessionEnd={onAdminSessionEnd}
            onNavigate={onClose}
          />
        </div>
      </div>
    </div>
  )
}
