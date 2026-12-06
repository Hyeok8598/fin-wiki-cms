import { defineConfig, devices } from '@playwright/test'

// E2E 테스트 설정
// 더미 데이터 모드(WIKI_DATA_SOURCE=dummy)로 서버를 띄워 Notion 없이 실행한다
// 실행 전 `npm run build`가 필요하다 (서버는 프로덕션 빌드를 `start`로 띄운다)
const PORT = 3100
const BASE_URL = `http://localhost:${PORT}`

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: BASE_URL,
    // 로컬에 떠 있는 서버(Notion 모드일 수 있음)를 재사용하면 더미 모드가 보장되지 않으므로 항상 새로 띄운다
    reuseExistingServer: false,
    env: {
      ...(process.env as Record<string, string>),
      WIKI_DATA_SOURCE: 'dummy',
    },
  },
})
