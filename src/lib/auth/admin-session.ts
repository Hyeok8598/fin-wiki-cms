import 'server-only'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import { env } from '@/lib/env'
import {
  type AdminConfig,
  isValidSessionToken,
  matchesAdminCredentials,
  signSession,
} from '@/lib/auth/admin-crypto'

export const ADMIN_SESSION_COOKIE = 'admin_session'
export const ADMIN_LOGIN_PATH = '/admin/login'

// 세션 유효 시간: 8시간 고정 (연장 없음)
const ADMIN_SESSION_MAX_AGE_SECONDS = 8 * 60 * 60

// 환경 변수 계정 설정을 읽는다. 하나라도 비어 있으면 null (관리자 접근 차단)
function getAdminConfig(): AdminConfig | null {
  const { ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET } = env
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !ADMIN_SESSION_SECRET) return null

  return {
    username: ADMIN_USERNAME,
    password: ADMIN_PASSWORD,
    sessionSecret: ADMIN_SESSION_SECRET,
  }
}

// 쿠키 속성: HttpOnly, SameSite=Lax, 운영 환경에서만 Secure, /admin 경로로 한정
function sessionCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: env.NODE_ENV === 'production',
    path: '/admin',
    maxAge,
  }
}

// 아이디와 비밀번호가 환경 변수 계정과 일치하는지 확인한다
export function verifyAdminCredentials(username: string, password: string) {
  return matchesAdminCredentials({ username, password }, getAdminConfig())
}

// 로그인 성공 시 서명된 세션 쿠키를 발급한다
export async function createAdminSession(): Promise<void> {
  const config = getAdminConfig()
  if (!config) throw new Error('관리자 계정 환경 변수가 설정되지 않았습니다.')

  const expiresAt = Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000
  const cookieStore = await cookies()
  cookieStore.set(
    ADMIN_SESSION_COOKIE,
    signSession(expiresAt, config.sessionSecret),
    sessionCookieOptions(ADMIN_SESSION_MAX_AGE_SECONDS)
  )
}

// 현재 요청이 유효한 관리자 세션을 가지고 있는지 확인한다
export async function hasAdminSession(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value
  const secret = getAdminConfig()?.sessionSecret ?? null

  return isValidSessionToken(token, secret, Date.now())
}

// 관리자 페이지 맨 앞에서 호출한다. 세션이 없으면 로그인 화면으로 보낸다
export async function requireAdmin(): Promise<void> {
  if (!(await hasAdminSession())) redirect(ADMIN_LOGIN_PATH)
}

// 로그아웃: 같은 속성으로 만료 시각 0을 설정해 쿠키를 지운다
// 참고: 같은 이름의 쿠키는 응답 한 번에 하나만 설정되므로, 이전 버전(/admin 경로) 쿠키는 따로 지우지 않는다
export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(ADMIN_SESSION_COOKIE, '', sessionCookieOptions(0))
}
