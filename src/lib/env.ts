import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  VERCEL_URL: z.string().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  // Notion 연동 설정 (.env.example과 항상 함께 수정)
  // NOTION_API_KEY는 서버 전용이므로 NEXT_PUBLIC_ 접두사를 붙이지 않는다.
  // 값은 Task 014 전까지 사용하지 않으므로 optional로 둔다.
  NOTION_API_KEY: z.string().optional(),
  NOTION_TERM_DB_ID: z.string().optional(),
  NOTION_CONCEPT_DB_ID: z.string().optional(),
  NOTION_PROCESS_DB_ID: z.string().optional(),
  NOTION_PROCESS_STEP_DB_ID: z.string().optional(),
  // 데이터 소스 선택. dummy는 E2E 테스트 전용이며 기본값은 notion이다
  WIKI_DATA_SOURCE: z.enum(['notion', 'dummy']).default('notion'),
  // 관리자 계정 설정 (서버 전용, NEXT_PUBLIC_ 접두사 금지)
  // 값이 하나라도 없으면 관리자 로그인이 항상 막힌다 (공개 화면에는 영향 없음)
  ADMIN_USERNAME: z.string().optional(),
  ADMIN_PASSWORD: z.string().optional(),
  ADMIN_SESSION_SECRET: z.string().optional(),
})

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  VERCEL_URL: process.env.VERCEL_URL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NOTION_API_KEY: process.env.NOTION_API_KEY,
  NOTION_TERM_DB_ID: process.env.NOTION_TERM_DB_ID,
  NOTION_CONCEPT_DB_ID: process.env.NOTION_CONCEPT_DB_ID,
  NOTION_PROCESS_DB_ID: process.env.NOTION_PROCESS_DB_ID,
  NOTION_PROCESS_STEP_DB_ID: process.env.NOTION_PROCESS_STEP_DB_ID,
  WIKI_DATA_SOURCE: process.env.WIKI_DATA_SOURCE,
  ADMIN_USERNAME: process.env.ADMIN_USERNAME,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
  ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
})

export type Env = z.infer<typeof envSchema>
