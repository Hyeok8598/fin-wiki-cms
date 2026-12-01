# Development Guidelines (AI Agent 전용)

## 1. 프로젝트 개요

- **프로젝트**: fin-wiki-cms (여신 업무 용어·업무 개념·업무 프로세스를 제공하는 공개 위키)
- **스택**: Next.js 15.5.3 (App Router, Turbopack), React 19.1.0, TypeScript 5, TailwindCSS v4, shadcn/ui (new-york), Radix UI, Lucide, React Hook Form + Zod, @notionhq/client 5.32.0
- **콘텐츠 원천**: Notion 데이터베이스 4종 (용어, 업무 개념, 업무 프로세스, 프로세스 단계)
- **진행 기준 문서**: `docs/ROADMAP.md` (Task 단위 진행), `docs/PRD.md` (요구사항), `CLAUDE.md` (개발 지침)

## 2. 프로젝트 구조

- `src/app/`: 라우트 (App Router)
  - `page.tsx`: 홈 `/`
  - `terms/page.tsx`, `terms/[slug]/page.tsx`: 용어 목록·상세
  - `concepts/page.tsx`, `concepts/[slug]/page.tsx`: 업무 개념 목록·상세
  - `processes/page.tsx`, `processes/[slug]/page.tsx`: 업무 프로세스 목록·상세
  - `search/page.tsx`: 검색 결과
  - `not-found.tsx`: 찾을 수 없음
  - `layout.tsx`, `globals.css`: 전역 레이아웃·스타일
- `src/components/`: 공통 컴포넌트 (shadcn UI 포함)
- `src/lib/`: 공통 유틸, 환경 변수 (`src/lib/env.ts`)
- `docs/`: 로드맵, PRD, 가이드

## 3. 코드 표준

- **변수명·함수명·타입명**: 영어 사용
- **주석·문서·커밋 메시지**: 한국어 사용
- **포맷**: Prettier 규칙 준수 (`.prettierrc`), ESLint 규칙 준수
- **임포트**: 다른 디렉터리 모듈은 `@/` 별칭 사용. 상대 경로 임포트 금지
  - 예: `import { Container } from "@/components/layout/container"` (허용)
  - 예: `import { Container } from "../../components/layout/container"` (금지)
- **동적 라우트 params**: Next.js 15 기준 `params`는 Promise이므로 반드시 `await params`로 읽는다
  - 예: `const { slug } = await params;` (허용)
  - 예: `params.slug` 직접 접근 (금지)

## 4. 기능 구현 규칙

- **공개 항목만 노출**: 목록, 상세, 검색 모든 구간에서 비공개 항목을 반환하거나 표시하지 않는다
- **Notion 실연동 시점**: Phase 3 Task 014 이전에는 Notion API 호출 코드를 작성하지 않는다. 그 이전 데이터는 더미 데이터 함수로만 제공한다
- **Notion ID 방식**: 환경 변수는 Database ID(`*_DB_ID`)를 사용한다. Data Source ID는 `databases.retrieve`로 구해 모듈 메모리에 1회 보관한다
- **Notion 조회**: `dataSources.query` 사용. 검색은 `contains` 필터, 대소문자 무시
- **목록 정렬**: 용어·개념·프로세스 목록은 Notion 기본 반환 순서를 사용한다. 프로세스 단계는 순서 기준으로 정렬한다
- **오류 처리**: 오류 응답에 내부 정보(스택, ID, 토큰)를 노출하지 않는다
- **슬러그**: 상세 URL은 DB의 `슬러그` 속성을 사용한다

## 5. 로드맵 워크플로우 (필수)

1. 작업 시작 전 `docs/ROADMAP.md`에서 현재 Task와 완료 조건을 확인한다
2. Task 완료 조건을 모두 만족한 경우에만 해당 Task 제목에 ✅를 붙인다
3. Phase 내 모든 Task가 완료되면 Phase 제목에 ✅를 추가한다
4. 한 Task 단위가 끝나면 멈추고 사용자 지시를 기다린다. **다음 Task를 자동으로 이어서 진행하지 않는다**
5. API 연동 및 비즈니스 로직 Task(014~019, 020, 022, 018)는 Playwright MCP 테스트 통과 후에만 완료 처리한다

## 6. 완료 검증 명령

- 모든 Task 완료 전: `npm run check-all` 통과
- 라우트·빌드 영향 Task: `npm run build` 성공
- 타입 정의 Task(003): `npx tsc --noEmit` 통과

## 7. 주요 파일 연동 규칙

- `src/lib/env.ts`에 NOTION 변수를 추가하는 작업은 **사용자 결정 후에만** 수행한다. 결정 전에는 이 파일을 수정하지 않는다
- `.env.example`의 NOTION 변수 목록과 `src/lib/env.ts`는 항상 함께 맞춘다
- 헤더 컴포넌트(`src/components/layout/header.tsx`)를 수정할 때 상대 경로 임포트가 있으면 `@/` 별칭으로 바꾼다
- 라우트를 추가·변경할 때는 헤더 내비게이션(Task 004, 007)과 `docs/ROADMAP.md` 라우트 목록을 함께 확인한다

## 8. 판단 기준 (모호할 때)

1. 로드맵 현재 Task의 완료 조건을 최우선으로 따른다
2. 로드맵에 없는 기능(MVP 이후 기능, 추가 Notion 기능)은 구현하지 않는다
3. 구현 방법이 여러 개면 변경 범위가 가장 작은 방법을 선택하고 결과에 이유를 적는다
4. 파일을 수정하기 전에 사용자 결정이 필요한 항목(예: env 변수 추가)이면 수정하지 않고 보고한다

## 9. 금지 사항 (요약)

- **금지**: 사용자 결정이 필요한 항목을 임의로 수정
- **금지**: 로드맵에 없는 Phase, Task, 기능 추가
- **금지**: Phase 2 이전 단계에서 Notion API 실연동 코드 작성
- **금지**: 비공개 항목 노출
- **금지**: 상대 경로 임포트, 영어 주석, 한국어 변수명
- **금지**: Task 완료 조건을 만족하지 않은 상태에서 ✅ 표시
- **금지**: 여러 Task를 한 번에 진행하고 중간 보고 생략
