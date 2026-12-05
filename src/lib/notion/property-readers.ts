import type { PageObjectResponse } from '@notionhq/client'

import { WikiDataError } from '@/lib/notion/errors'

type PageProperty = PageObjectResponse['properties'][string]
type PropertyType = PageProperty['type']

// 속성을 찾아 기대한 타입인지 확인한다
// 속성명이나 타입이 Notion DB와 다르면 설정 오류이므로 예외로 알린다
function getProperty<T extends PropertyType>(
  page: PageObjectResponse,
  name: string,
  expectedType: T
): Extract<PageProperty, { type: T }> {
  const property = page.properties[name]
  if (!property || property.type !== expectedType) {
    throw new WikiDataError(`속성 불일치: ${name} (${expectedType})`)
  }
  return property as Extract<PageProperty, { type: T }>
}

function joinPlainText(items: { plain_text: string }[]): string {
  return items.map(item => item.plain_text).join('')
}

export function readTitle(page: PageObjectResponse, name: string): string {
  return joinPlainText(getProperty(page, name, 'title').title)
}

export function readRichText(page: PageObjectResponse, name: string): string {
  return joinPlainText(getProperty(page, name, 'rich_text').rich_text)
}

export function readCheckbox(page: PageObjectResponse, name: string): boolean {
  return getProperty(page, name, 'checkbox').checkbox
}

export function readNumber(page: PageObjectResponse, name: string): number {
  return getProperty(page, name, 'number').number ?? 0
}

// relation은 페이지 ID 목록만 제공한다. 이름과 슬러그는 호출 측에서 조회 인덱스로 채운다
export function readRelationIds(
  page: PageObjectResponse,
  name: string
): string[] {
  return getProperty(page, name, 'relation').relation.map(ref => ref.id)
}
