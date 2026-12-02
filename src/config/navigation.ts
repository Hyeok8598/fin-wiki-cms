export interface NavItem {
  title: string
  href: string
}

// 헤더 내비게이션 메뉴 (PRD: F011, 메뉴 구조)
// 헤더 검색창은 후속 Task에서 추가, 현재는 검색 페이지 링크만 둠
export const NAV_ITEMS: NavItem[] = [
  { title: '홈', href: '/' },
  { title: '용어', href: '/terms' },
  { title: '업무 개념', href: '/concepts' },
  { title: '업무 프로세스', href: '/processes' },
  { title: '검색', href: '/search' },
]

// 현재 경로가 메뉴 항목에 해당하는지 판정한다
// 홈(/)은 정확히 일치할 때만, 나머지는 하위 경로(예: /terms/ltv)도 포함한다
export function isActiveNavItem(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}
