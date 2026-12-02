'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, isActiveNavItem } from '@/config/navigation'

export function MainNav() {
  const pathname = usePathname()

  return (
    <nav className="flex items-center space-x-6 lg:space-x-8">
      {NAV_ITEMS.map(item => {
        const isActive = isActiveNavItem(pathname, item.href)

        return (
          <Link
            key={item.href}
            href={item.href}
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
