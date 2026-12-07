import { createHash, createHmac, timingSafeEqual } from 'crypto'

// 관리자 계정 설정 (환경 변수에서 읽어 온 값)
export type AdminConfig = {
  username: string
  password: string
  sessionSecret: string
}

// 두 문자열을 SHA-256 해시로 바꿔 길이를 맞춘 뒤 상수 시간으로 비교한다
export function safeEqual(a: string, b: string): boolean {
  const hashA = createHash('sha256').update(a).digest()
  const hashB = createHash('sha256').update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

// 입력한 아이디와 비밀번호가 환경 변수 계정과 일치하는지 확인한다
// 설정이 없으면(null) 항상 불일치로 판정한다
export function matchesAdminCredentials(
  input: { username: string; password: string },
  config: AdminConfig | null
): boolean {
  if (!config) return false

  const isSameUsername = safeEqual(input.username, config.username)
  const isSamePassword = safeEqual(input.password, config.password)
  return isSameUsername && isSamePassword
}

// HMAC-SHA256 서명 (base64url)
function signPayload(payload: string, secret: string): string {
  return createHmac('sha256', secret).update(payload).digest('base64url')
}

// 세션 토큰 형식: "만료시각(ms).서명"
export function signSession(expiresAt: number, secret: string): string {
  const payload = String(expiresAt)
  return `${payload}.${signPayload(payload, secret)}`
}

// 서명이 맞고 만료 전인지 확인한다. 서명을 먼저 검증하고 만료 시각을 본다
export function isValidSessionToken(
  token: string | undefined,
  secret: string | null,
  now: number
): boolean {
  if (!token || !secret) return false

  const parts = token.split('.')
  if (parts.length !== 2) return false

  const [payload, signature] = parts
  if (!safeEqual(signature, signPayload(payload, secret))) return false

  const expiresAt = Number(payload)
  return Number.isFinite(expiresAt) && expiresAt > now
}
