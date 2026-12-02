import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  description?: string
  // 제목 오른쪽 또는 아래에 놓을 부가 요소 (배지, 버튼 등)
  children?: ReactNode
}

// 페이지 상단 제목 영역 (모든 목록/상세 페이지에서 공통 사용)
export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <header className="mb-6 space-y-2 border-b pb-4">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {description && <p className="text-muted-foreground">{description}</p>}
      {children}
    </header>
  )
}
