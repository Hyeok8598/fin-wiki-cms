export interface NavItem {
  title: string
  href: string
  // 관리자 세션일 때 연결할 관리자 화면 경로 (없으면 href를 그대로 쓴다)
  adminHref?: string
}

// 헤더 내비게이션 메뉴 (PRD: F011, 메뉴 구조)
// 데스크톱 헤더에는 검색 입력창이 있고, 모바일에서는 이 링크로 /search 페이지에 들어가 검색한다
export const NAV_ITEMS: NavItem[] = [
  { title: '홈', href: '/' },
  { title: '용어', href: '/terms', adminHref: '/admin/terms' },
  {
    title: '업무 개념',
    href: '/concepts',
    adminHref: '/admin/concepts',
  },
  {
    title: '업무 프로세스',
    href: '/processes',
    adminHref: '/admin/processes',
  },
  { title: '검색', href: '/search' },
]

// 관리자 세션 여부에 따라 메뉴가 연결할 경로를 고른다
export function resolveNavHref(item: NavItem, isAdmin: boolean): string {
  return isAdmin && item.adminHref ? item.adminHref : item.href
}

// 현재 경로가 메뉴 항목에 해당하는지 판정한다
// 홈(/)은 정확히 일치할 때만, 나머지는 하위 경로(예: /terms/ltv)도 포함한다
export function isActiveNavItem(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}
