import Link from 'next/link'

import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { requireAdmin } from '@/lib/auth/admin-session'

// 관리자 메인: 인증된 사용자만 볼 수 있으며, 유형별 전체 목록(비공개 포함)으로 연결한다
const ADMIN_SECTIONS = [
  { href: '/admin/terms', title: '용어', description: '전체 용어 목록' },
  {
    href: '/admin/concepts',
    title: '업무 개념',
    description: '전체 업무 개념 목록',
  },
  {
    href: '/admin/processes',
    title: '업무 프로세스',
    description: '전체 업무 프로세스 목록',
  },
]

export default async function AdminPage() {
  await requireAdmin()

  return (
    <Container className="py-16">
      <PageHeader
        title="관리자"
        description="비공개 항목을 포함해 콘텐츠를 확인합니다."
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {ADMIN_SECTIONS.map(section => (
          <li key={section.href}>
            <Link
              href={section.href}
              className="hover:border-primary block rounded-xl border p-6 transition-colors"
            >
              <p className="font-semibold">{section.title}</p>
              <p className="text-muted-foreground text-sm">
                {section.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}
