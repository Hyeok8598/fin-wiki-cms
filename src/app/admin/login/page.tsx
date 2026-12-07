import { redirect } from 'next/navigation'

import { AdminLoginForm } from '@/components/admin/admin-login-form'
import { PageHeader } from '@/components/common/page-header'
import { Container } from '@/components/layout/container'
import { hasAdminSession } from '@/lib/auth/admin-session'

// 이미 로그인한 상태에서는 관리자 메인으로 보낸다
export default async function AdminLoginPage() {
  if (await hasAdminSession()) redirect('/admin')

  return (
    <Container className="py-16">
      <PageHeader
        title="관리자 로그인"
        description="관리자 계정으로 로그인하면 비공개 항목을 확인할 수 있습니다."
      />
      <div className="mt-6 max-w-sm">
        <AdminLoginForm />
      </div>
    </Container>
  )
}
