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
