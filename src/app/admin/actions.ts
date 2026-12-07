'use server'

import { redirect } from 'next/navigation'

import {
  clearAdminSession,
  createAdminSession,
  verifyAdminCredentials,
} from '@/lib/auth/admin-session'
import {
  adminLoginSchema,
  type AdminLoginInput,
} from '@/lib/schemas/admin-login'

// 실패 원인(아이디 또는 비밀번호)을 구분하지 않도록 고정 문구를 쓴다
const LOGIN_FAILED_MESSAGE = '아이디 또는 비밀번호가 올바르지 않습니다.'

export type AdminLoginResult = {
  success: false
  message: string
}

// 로그인 성공 시 /admin으로 이동하고, 실패 시 메시지를 반환한다
export async function loginAdmin(
  input: AdminLoginInput
): Promise<AdminLoginResult> {
  const parsed = adminLoginSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0].message }
  }

  const { username, password } = parsed.data
  if (!verifyAdminCredentials(username, password)) {
    return { success: false, message: LOGIN_FAILED_MESSAGE }
  }

  await createAdminSession()
  redirect('/admin')
}

// 관리자 세션만 지운다 (헤더 로그아웃 버튼). 이동은 호출하는 쪽에서 결정한다
export async function endAdminSession(): Promise<void> {
  await clearAdminSession()
}
