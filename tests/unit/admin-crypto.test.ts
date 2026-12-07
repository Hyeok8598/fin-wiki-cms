import { describe, expect, it } from 'vitest'

import {
  type AdminConfig,
  isValidSessionToken,
  matchesAdminCredentials,
  signSession,
} from '@/lib/auth/admin-crypto'

const CONFIG: AdminConfig = {
  username: 'admin',
  password: 'correct-password',
  sessionSecret: 'test-secret-value',
}
const NOW = 1_000_000
const FUTURE = NOW + 60_000

// 환경 변수 계정과 세션 서명 규칙을 순수 함수로 검증한다
describe('관리자 자격 증명 확인', () => {
  it('아이디와 비밀번호가 모두 일치하면 통과한다', () => {
    expect(
      matchesAdminCredentials(
        { username: 'admin', password: 'correct-password' },
        CONFIG
      )
    ).toBe(true)
  })

  it('비밀번호가 틀리면 거부한다', () => {
    expect(
      matchesAdminCredentials(
        { username: 'admin', password: 'wrong-password' },
        CONFIG
      )
    ).toBe(false)
  })

  it('아이디가 틀리면 거부한다', () => {
    expect(
      matchesAdminCredentials(
        { username: 'other', password: 'correct-password' },
        CONFIG
      )
    ).toBe(false)
  })

  it('환경 변수 설정이 없으면(null) 항상 거부한다', () => {
    expect(
      matchesAdminCredentials({ username: 'admin', password: '' }, null)
    ).toBe(false)
  })
})

describe('관리자 세션 토큰 검증', () => {
  it('서명이 맞고 만료 전이면 유효하다', () => {
    const token = signSession(FUTURE, CONFIG.sessionSecret)

    expect(isValidSessionToken(token, CONFIG.sessionSecret, NOW)).toBe(true)
  })

  it('만료 시각이 지나면 거부한다', () => {
    const token = signSession(NOW - 1, CONFIG.sessionSecret)

    expect(isValidSessionToken(token, CONFIG.sessionSecret, NOW)).toBe(false)
  })

  it('만료 시각을 바꾸면(변조) 거부한다', () => {
    const token = signSession(NOW - 1, CONFIG.sessionSecret)
    const [, signature] = token.split('.')
    const forged = `${FUTURE}.${signature}`

    expect(isValidSessionToken(forged, CONFIG.sessionSecret, NOW)).toBe(false)
  })

  it('다른 키로 서명한 토큰은 거부한다', () => {
    const token = signSession(FUTURE, 'another-secret')

    expect(isValidSessionToken(token, CONFIG.sessionSecret, NOW)).toBe(false)
  })

  it('쿠키가 없거나 형식이 틀리면 거부한다', () => {
    expect(isValidSessionToken(undefined, CONFIG.sessionSecret, NOW)).toBe(
      false
    )
    expect(isValidSessionToken('', CONFIG.sessionSecret, NOW)).toBe(false)
    expect(isValidSessionToken('no-dot-here', CONFIG.sessionSecret, NOW)).toBe(
      false
    )
  })

  it('서명 키가 없으면(null) 항상 거부한다', () => {
    const token = signSession(FUTURE, CONFIG.sessionSecret)

    expect(isValidSessionToken(token, null, NOW)).toBe(false)
  })
})
