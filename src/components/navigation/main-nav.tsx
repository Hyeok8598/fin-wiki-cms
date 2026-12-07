'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, isActiveNavItem, resolveNavHref } from '@/config/navigation'

interface MainNavProps {
  // 관리자 세션이면 메뉴가 관리자 화면으로 연결된다
  isAdmin: boolean
}

export function MainNav({ isAdmin }: MainNavProps) {
  const pathname = usePathname()

  return (
    <nav className="flex items-center space-x-6 lg:space-x-8">
      {NAV_ITEMS.map(item => {
        const href = resolveNavHref(item, isAdmin)
        const isActive = isActiveNavItem(pathname, href)

        return (
          <Link
            key={item.href}
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'hover:text-primary text-sm font-medium whitespace-nowrap transition-colors',
              isActive ? 'text-foreground' : 'text-foreground/60'
            )}
          >
            {item.title}
          </Link>
        )
      })}
    </nav>
  )
}
