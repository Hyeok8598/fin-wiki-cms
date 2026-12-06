import { defineConfig } from 'vitest/config'

// 단위 테스트 설정. tsconfig의 "@/*" 경로 별칭을 Vite가 직접 해석한다
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
  },
})
