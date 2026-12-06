import { env } from '@/lib/env'

// 사이트 공통 메타데이터 값
export const SITE_NAME = 'fin-wiki-cms'
const DEFAULT_APP_URL = 'http://localhost:3000'
const DESCRIPTION_MAX_LENGTH = 160

// 절대 주소가 필요한 메타데이터(OG 이미지, canonical)의 기준 주소
// 운영 환경에서는 NEXT_PUBLIC_APP_URL에 실제 도메인을 설정한다
export function getSiteUrl(): URL {
  return new URL(env.NEXT_PUBLIC_APP_URL ?? DEFAULT_APP_URL)
}

// 본문을 검색 결과 설명에 맞는 길이로 줄인다 (공백 정리 후 자른다)
export function toMetaDescription(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (normalized.length <= DESCRIPTION_MAX_LENGTH) return normalized
  return `${normalized.slice(0, DESCRIPTION_MAX_LENGTH - 1)}…`
}
