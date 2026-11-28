export interface NavItem {
  title: string
  href: string
}

// 헤더 내비게이션 메뉴 (PRD: F011, 메뉴 구조)
// 검색은 헤더 검색창으로 별도 구현 예정
export const NAV_ITEMS: NavItem[] = [
  { title: '홈', href: '/' },
  { title: '용어', href: '/terms' },
  { title: '업무 개념', href: '/concepts' },
  { title: '업무 프로세스', href: '/processes' },
]
