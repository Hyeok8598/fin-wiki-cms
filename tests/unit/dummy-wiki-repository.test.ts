import { describe, expect, it } from 'vitest'

import { dummyWikiRepository } from '@/lib/data/wiki-repository'

// 공개 필터, slug 조회, 단계 정렬, 이름 검색 규칙을 더미 구현체로 검증한다
describe('dummyWikiRepository 공개 항목 조회', () => {
  it('getTerms는 공개 용어만 반환한다', async () => {
    const terms = await dummyWikiRepository.getTerms()

    expect(terms.length).toBeGreaterThan(0)
    expect(terms.every(term => term.isPublic)).toBe(true)
  })

  it('getTermBySlug는 공개 용어를 slug로 찾는다', async () => {
    const term = await dummyWikiRepository.getTermBySlug('ltv')

    expect(term?.name).toBe('담보인정비율')
  })

  it('getTermBySlug는 비공개 용어에 null을 반환한다', async () => {
    const term = await dummyWikiRepository.getTermBySlug('internal-draft')

    expect(term).toBeNull()
  })

  it('getConceptBySlug는 비공개 개념에 null을 반환한다', async () => {
    const concept =
      await dummyWikiRepository.getConceptBySlug('private-concept')

    expect(concept).toBeNull()
  })

  it('getProcessBySlug는 비공개 프로세스에 null을 반환한다', async () => {
    const process =
      await dummyWikiRepository.getProcessBySlug('private-process')

    expect(process).toBeNull()
  })
})

describe('dummyWikiRepository 프로세스 단계 정렬', () => {
  it('getProcessBySlug는 단계를 order 기준 오름차순으로 반환한다', async () => {
    const process =
      await dummyWikiRepository.getProcessBySlug('loan-application')
    const orders = process?.steps.map(step => step.order) ?? []

    expect(orders.length).toBeGreaterThan(1)
    expect(orders).toEqual([...orders].sort((a, b) => a - b))
  })
})

describe('dummyWikiRepository 이름 검색', () => {
  it('빈 키워드나 공백만 있는 키워드는 빈 결과를 반환한다', async () => {
    const result = await dummyWikiRepository.searchByName('   ')

    expect(result).toEqual({ terms: [], concepts: [], processes: [] })
  })

  it('이름에 키워드가 포함된 공개 항목만 찾는다', async () => {
    const result = await dummyWikiRepository.searchByName('담보')

    expect(result.terms.map(item => item.slug)).toContain('ltv')
  })

  it('비공개 항목은 키워드가 맞아도 검색되지 않는다', async () => {
    const result = await dummyWikiRepository.searchByName('내부')

    expect(result.terms).toEqual([])
  })
})
