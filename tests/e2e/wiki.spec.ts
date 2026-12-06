import { expect, test } from '@playwright/test'

// 핵심 사용자 여정: 목록, 상세, 관련 링크, 검색, 찾을 수 없음 (더미 데이터 기준)

test.describe('용어', () => {
  test('목록은 공개 용어만 보여준다', async ({ page }) => {
    await page.goto('/terms')

    await expect(page.getByRole('link', { name: /담보인정비율/ })).toBeVisible()
    await expect(page.getByText('내부 검토용 용어')).toHaveCount(0)
  })

  test('상세에서 관련 용어 링크를 누르면 해당 상세로 이동한다', async ({
    page,
  }) => {
    await page.goto('/terms/ltv')

    await expect(
      page.getByRole('heading', { level: 1, name: '담보인정비율' })
    ).toBeVisible()
    await page.getByRole('link', { name: '신용등급' }).first().click()

    await expect(page).toHaveURL(/\/terms\/credit-rating$/)
    await expect(
      page.getByRole('heading', { level: 1, name: '신용등급' })
    ).toBeVisible()
  })
})

test.describe('업무 개념과 프로세스', () => {
  test('개념 상세는 이름과 요약을 보여준다', async ({ page }) => {
    await page.goto('/concepts/credit-review')

    await expect(
      page.getByRole('heading', { level: 1, name: '여신 심사' })
    ).toBeVisible()
  })

  test('프로세스 상세는 단계를 순서대로 보여준다', async ({ page }) => {
    await page.goto('/processes/loan-application')

    const firstStep = page.getByText('고객 신청 정보를 시스템에 등록한다.')
    const secondStep = page.getByText('제출 서류의 누락 여부를 확인한다.')
    await expect(firstStep).toBeVisible()
    await expect(secondStep).toBeVisible()

    // 단계 순서(1번 등록 → 2번 확인)대로 화면에 나타나는지 확인한다
    const firstBox = await firstStep.boundingBox()
    const secondBox = await secondStep.boundingBox()
    expect(firstBox!.y).toBeLessThan(secondBox!.y)
  })
})

test.describe('키워드 검색', () => {
  test('이름에 키워드가 포함된 공개 항목을 찾는다', async ({ page }) => {
    await page.goto('/search?q=담보')

    await expect(page.getByRole('link', { name: /담보인정비율/ })).toBeVisible()
  })

  test('비공개 항목은 검색 결과에 나타나지 않는다', async ({ page }) => {
    await page.goto('/search?q=내부')

    await expect(page.getByText('내부 검토용 용어')).toHaveCount(0)
  })
})

test.describe('찾을 수 없음', () => {
  test('비공개 용어 주소는 404와 안내 문구를 보여준다', async ({ page }) => {
    const response = await page.goto('/terms/internal-draft')

    expect(response?.status()).toBe(404)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: '요청하신 항목을 찾을 수 없습니다',
      })
    ).toBeVisible()
  })

  test('존재하지 않는 프로세스 주소는 404를 반환한다', async ({ page }) => {
    const response = await page.goto('/processes/no-such-process')

    expect(response?.status()).toBe(404)
  })
})

test.describe('페이지 메타데이터', () => {
  test('페이지마다 제목이 다르고 사이트 이름 템플릿을 따른다', async ({
    page,
  }) => {
    await page.goto('/terms')
    await expect(page).toHaveTitle('용어 | fin-wiki-cms')

    await page.goto('/concepts')
    await expect(page).toHaveTitle('업무 개념 | fin-wiki-cms')
  })

  test('상세 페이지는 항목 이름과 정의 기반 설명을 쓴다', async ({ page }) => {
    await page.goto('/terms/ltv')

    await expect(page).toHaveTitle('담보인정비율 | fin-wiki-cms')
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute('content')
    expect(description).toContain('담보 가치 대비 대출 금액')
  })

  test('검색 결과 페이지는 색인하지 않도록 표시한다', async ({ page }) => {
    await page.goto('/search?q=담보')

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex/
    )
  })
})
