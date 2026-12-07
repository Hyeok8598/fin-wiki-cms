import { z } from 'zod'

// 관리자 로그인 입력 검증 (클라이언트 폼과 서버 액션이 함께 사용한다)
export const adminLoginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, '아이디를 입력해 주세요.')
    .max(100, '아이디는 100자 이하로 입력해 주세요.'),
  password: z
    .string()
    .min(1, '비밀번호를 입력해 주세요.')
    .max(200, '비밀번호는 200자 이하로 입력해 주세요.'),
})

export type AdminLoginInput = z.infer<typeof adminLoginSchema>
