# Development Guidelines (AI Agent 전용)

> 이 문서는 AI 에이전트가 작업 시 참조하는 프로젝트 규칙이다. 일반 개발 지식은 포함하지 않는다.
> 충돌 시 우선순위: **이 문서 > CLAUDE.md > docs/guides/\* > 일반 관례**
> 실제 코드와 다른 내용은 "현재 코드 기준"을 따른다.

---

## 1. Project Overview

- 서비스: 여신 업무 금융 용어·업무 개념·업무 프로세스를 제공하는 **공개 열람 전용** 웹 위키
- 콘텐츠 원천: Notion 데이터베이스 4종 (용어, 업무 개념, 업무 프로세스, 프로세스 단계)
- 스택: Next.js 15.5.3 (App Router, Turbopack) / React 19.1.0 / TypeScript 5 / TailwindCSS v4 / shadcn/ui (new-york, neutral) / React Hook Form + Zod / @notionhq/client 5.32.0
- 로그인·회원가입 없음. 편집은 Notion에서만 수행.
- 진행 기준 문서: `docs/ROADMAP.md` (Phase/Task), 요구사항: `docs/PRD.md` (기능 ID F001~F012)

---

## 2. Project Architecture (현재 실제 구조)

```
src/
├── app/
│   ├── layout.tsx          # 루트 레이아웃: ThemeProvider, Header, Footer 배치 (수정 시 주의)
│   ├── page.tsx            # 홈 (/)
│   ├── not-found.tsx       # 404 페이지
│   └── globals.css         # Tailwind v4 + shadcn CSS 변수 토큰
├── components/
│   ├── ui/                 # shadcn/ui 생성 파일 (비즈니스 로직 금지)
│   ├── layout/             # header.tsx, footer.tsx, container.tsx
│   ├── navigation/         # main-nav.tsx, mobile-nav.tsx
│   ├── providers/          # theme-provider.tsx
│   └── theme-toggle.tsx
├── config/
│   └── navigation.ts       # NAV_ITEMS (헤더 메뉴 단일 원천)
└── lib/
    ├── utils.ts            # cn()
    └── env.ts              # 환경 변수 zod 검증
docs/                       # PRD, ROADMAP, guides/
public/                     # 정적 파일
```

### 존재하지 않는 항목 (가이드 예시에만 있음 — 생성·참조 금지)

- `src/app/login/`, `src/app/signup/`, `src/components/login-form.tsx`, `src/components/signup-form.tsx`
- `src/components/sections/`, `src/components/charts/`
- `src/hooks/` (alias `@/hooks`는 components.json에 정의되어 있으나 폴더 없음. 훅이 필요할 때 생성)
- `react-window` (의존성 없음, `component-patterns.md`의 가상화 예시는 사용 금지)

### 로드맵 기준 예정 구조 (Task 번호 기준으로만 생성)

| 대상                                                  | 생성 Task | 비고                   |
| ----------------------------------------------------- | --------- | ---------------------- |
| `/terms`, `/concepts`, `/processes`, `/search` 라우트 | 002       | 골격 페이지            |
| `src/types/` (도메인 타입)                            | 003       | 데이터 모델 = PRD 필드 |
| `src/lib/notion/` (Notion 클라이언트·조회 함수)       | 014       | Phase 3 이전 생성 금지 |
| 목록·상세 페이지                                      | 008~013   | 더미 데이터 기반 먼저  |

---

## 3. Code Standards

### 3.1 포맷 (`.prettierrc` 기준, 수동 작성 시에도 준수)

- **세미콜론 없음** (`semi: false`)
- **작은따옴표** (`singleQuote: true`) — 단, JSX 속성값은 Prettier 기본대로 **큰따옴표** (`className="..."`, 기존 `header.tsx`와 일치)
- 들여쓰기 2칸, 탭 금지
- 한 줄 80자 (`printWidth: 80`)
- 화살표 함수 인자 괄호 생략 (`arrowParens: avoid`): `items.map(item => ...)`
- 후행 쉼표 ES5 규칙 (`trailingComma: es5`)
- Tailwind 클래스는 `prettier-plugin-tailwindcss`가 정렬 → 직접 정렬하지 않는다
- 커밋 전 `lint-staged`(eslint --fix, prettier --write)가 자동 실행됨 (`.husky/pre-commit`)

### 3.2 네이밍

| 대상            | 규칙               | 예시                               |
| --------------- | ------------------ | ---------------------------------- |
| 파일명          | kebab-case         | `main-nav.tsx`, `term-detail.ts`   |
| 컴포넌트 함수   | PascalCase         | `export function MainNav()`        |
| 변수·함수·훅    | camelCase          | `getPublishedTerms`, `useTermList` |
| 타입·인터페이스 | PascalCase         | `Term`, `ProcessStep`, `NavItem`   |
| 상수            | UPPER_SNAKE_CASE   | `NAV_ITEMS`                        |
| 폴더            | kebab-case, 소문자 | `navigation/`, `process-steps/`    |
| 환경 변수       | UPPER_SNAKE_CASE   | `NOTION_TERM_DB_ID`                |

- **금지**: `user_profile.tsx`, `Components/`, `userProfile()` 컴포넌트명
- 약어는 대문자 유지: `APIEndpoint`, `URL`

### 3.3 주석·문서 언어

- **코드 주석: 한국어**
- **문서(docs/, shrimp-rules.md 등): 한국어**
- 변수·함수·타입명: 영어
- 커밋 메시지: 한국어 + 이모지 + 타입 접두어 (예: `📝 docs: 개발 로드맵 페이즈 재구성`, `🎉 init: ...`)

### 3.4 Export

- 컴포넌트·유틸: **named export** (`export function X`)
- 페이지·레이아웃(`page.tsx`, `layout.tsx`, `not-found.tsx`): **default export** (Next.js 요구사항)
- 같은 심볼을 named와 default로 동시에 export **금지**

### 3.5 Import

```ts
// ✅ 허용: alias
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { NAV_ITEMS } from '@/config/navigation'

// ❌ 금지: 상대 경로 (`./`, `../` 모두 금지)
import { Button } from '../../components/ui/button'
```

- **기존 위반 (수정 대상)**: `src/components/layout/header.tsx:11`, `src/components/layout/footer.tsx:1` — `./container`
  → 이 두 파일을 수정할 때 `@/components/layout/container`로 함께 변경한다.
- import 순서: 외부 라이브러리 → `@/` 내부 모듈 → 상대 경로 (`docs/guides/project-structure.md` 기준)

### 3.6 파일 크기

- 300줄 초과 시 분할을 우선 검토. 500줄 이상은 반드시 분할.

---

## 4. Functionality Implementation Standards

### 4.1 공통 원칙

- **모든 구현은 `docs/ROADMAP.md` Task 번호를 기준으로 한다.** Task 범위 밖 기능(로그인, 회원가입, 댓글, 편집 UI, 다국어, MVP 이후 기능) 구현 금지.
- 공개 여부(`공개 여부`) 필터는 **목록·상세·검색 모든 경로에서 적용**. 비공개 항목은 목록·검색 노출 금지, 상세 접근 시 찾을 수 없음 처리 (F012). 프로세스 단계는 소속 프로세스의 공개 여부를 따른다.
- 로드맵 Phase 1에서는 **Notion 실연동 코드 작성 금지**. Phase 2까지는 더미 데이터 + 데이터 접근 인터페이스만 작성.

### 4.2 라우트

| 경로                                                     | 페이지                   | 기능 ID          |
| -------------------------------------------------------- | ------------------------ | ---------------- |
| `/`                                                      | 홈, 카테고리 카드 3종    | F001             |
| `/terms`, `/concepts`, `/processes`                      | 목록                     | F002, F004, F006 |
| `/terms/[slug]`, `/concepts/[slug]`, `/processes/[slug]` | 상세 (slug 기준)         | F003, F005, F007 |
| `/search`                                                | 키워드 검색 결과         | F009             |
| 존재하지 않는 경로·비공개 항목                           | not-found 안내 + 홈 버튼 | F012             |

- 상세 경로의 동적 세그먼트명(`[slug]`)은 로드맵 "잘못된 slug" 엣지 케이스 기준이며, Task 002 구현 시 확정 후 이 표를 갱신한다.
- 헤더 메뉴는 **`src/config/navigation.ts`의 `NAV_ITEMS`에만** 추가한다. `header.tsx`나 `main-nav.tsx`에 메뉴를 하드코딩하지 않는다.

### 4.3 데이터 계층 (Task 003 이후 적용)

- 도메인 타입은 PRD 데이터 모델 필드를 **모두** 반영한다 (Task 003 완료 조건).
- 더미 데이터 조회 함수와 Notion 조회 함수는 **같은 인터페이스**를 구현한다. 페이지 컴포넌트는 데이터 출처를 알지 못해야 한다.
- 목록은 정렬하지 않고 Notion 기본 반환 순서를 사용한다 (용어·개념·프로세스 목록 모두 해당).
- 프로세스 단계는 순서(order) 번호 순으로 정렬한다 (동일 순서·누락 값 처리 규칙은 Task 017에서 확정).
- Notion 본문 블록 렌더링(F008)은 **제목, 문단, 목록, 표, 이미지 5종만** 지원. 나머지 블록은 자리 표시(미지원 안내)로 처리.

### 4.4 Notion 연동 및 환경 변수 (환경 변수 스키마는 Task 001 선반영, SDK 연동은 Task 014 이후)

- 사용 변수는 `.env.example`에 정의된 5개뿐이다: `NOTION_API_KEY`, `NOTION_TERM_DB_ID`, `NOTION_CONCEPT_DB_ID`, `NOTION_PROCESS_DB_ID`, `NOTION_PROCESS_STEP_DB_ID`
- 5개 변수는 `src/lib/env.ts`에 optional 문자열로 정의되어 있다. 값이 없어도 빌드는 실패하지 않는다. Notion 클라이언트 코드는 Task 014 전까지 작성하지 않는다.
- 새 환경 변수 추가 시: **`.env.example` + `src/lib/env.ts` 스키마 동시 수정** (둘 중 하나만 수정 금지)
- `NOTION_API_KEY`는 **서버 전용**. `NEXT_PUBLIC_` 접두사 금지, 클라이언트 컴포넌트에서 import 금지.
- Notion 오류 시 사용자에게 **내부 정보(스택, 응답 원문, DB ID, 키 일부) 노출 금지**. 일반 안내 문구만 표시.
- Notion 조회 결과는 타입 변환 후 반환 (원본 응답 객체를 그대로 페이지에 전달 금지).
- `NOTION_*_DB_ID`에는 **Database ID**(URL의 32자리 hex)를 넣는다. 조회는 SDK의 `dataSources.query({ data_source_id })`를 쓰므로, 서버 모듈에서 `databases.retrieve`로 Data Source ID를 **1회만** 구해 메모리에 보관한다 (Task 014).
- Data Source ID 조회 결과를 페이지 요청마다 다시 호출하지 않는다. 캐싱 정책(Task 022)과 별개로 모듈 단위 메모이제이션만 사용한다.

### 4.5 폼 및 검증

- 폼: **React Hook Form + Zod** (`@hookform/resolvers`). 상세 규칙은 `docs/guides/forms-react-hook-form.md`.
- 검색 폼 (Task 012): 빈 값 제출 시 검증 메시지 표시. 최대 길이는 구현 시 정하고 Task 012에서 확정.
- 검색 매칭: Notion `contains` 필터 기반 부분 일치, 대소문자 무시 (로드맵 가정 사항 7). 검색 대상은 용어명·업무 개념명·업무 프로세스명 3종이며, 공개 항목만 대상으로 한다.
- Server Action을 쓰는 경우 입력은 서버에서도 Zod로 다시 검증한다.

### 4.6 UI 구현

- 공통 UI는 `src/components/ui/`의 shadcn 컴포넌트를 사용. 신규 컴포넌트는 `npx shadcn@latest add <name>`으로 추가.
- `src/components/ui/` 파일은 비즈니스 로직 없이 유지. 페이지 전용 로직은 페이지 폴더 또는 `components/` 하위 카테고리에 둔다.
- 모바일 폭(768px 이하)에서 가로 스크롤 금지. 메뉴는 Sheet로 열린다 (`header.tsx`의 `useMediaQuery('(max-width: 768px)')`).

---

## 5. Framework / Library / Third-party Usage Standards

### 5.1 Next.js 15

- 기본은 **Server Component**. `'use client'`는 `useState`, `useEffect`, 이벤트 핸들러, `usePathname` 등 클라이언트 API가 필요한 파일에만 붙인다.
- 현재 `'use client'` 파일: `header.tsx`, `main-nav.tsx`, `mobile-nav.tsx`, `sonner.tsx`, `theme-toggle.tsx`, `theme-provider.tsx`, `ui/*` 일부. 새 파일에 붙일 때는 이유를 한 줄 주석으로 남긴다 (한국어).
- 데이터 조회(Notion, 더미)는 **Server Component 또는 Server 측 모듈**에서 수행. 클라이언트에서 직접 호출 금지.
- 상세·목록 페이지 데이터는 빌드/요청 시점에 가져온다. 캐싱 정책은 Task 022에서 정한다. 그 전까지 임의 `revalidate` 설정 금지.
- `params`는 Next 15 기준 Promise이므로 `await params`로 읽는다.

### 5.2 TailwindCSS v4 + shadcn/ui

- 색상은 **시맨틱 토큰만** 사용: `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `border-border` 등
- 하드코딩 색상 금지: `bg-white`, `text-gray-900`, `text-blue-600` 등
- 인라인 `style={{}}` 금지 (동적 값이 꼭 필요하면 사유를 한국어 주석으로 남기고 최소 범위로 사용)
- 조건부 클래스는 `cn()`으로 조합. 문자열 템플릿 조합 금지.
- 토큰 정의는 `src/app/globals.css`의 `:root`/`.dark`에서만 수정. 컴포넌트에 토큰 값을 재정의하지 않는다.
- 다크모드는 `next-themes` (`attribute="class"`, `defaultTheme="system"`) 기준. 모든 색상이 다크모드에서 대비를 유지해야 한다.

### 5.3 shadcn/ui

- `components.json`(style: new-york, iconLibrary: lucide)을 변경하지 않는다.
- `components/ui/*.tsx`를 직접 새로 작성하지 말고 CLI로 추가한다. 기존 파일을 수정할 때는 최소 변경만 한다.
- 아이콘은 `lucide-react`만 사용.

### 5.4 React Hook Form + Zod

- 스키마는 폼 컴포넌트와 같은 폴더 또는 `src/lib/schemas/`에 둔다 (파일명 kebab-case).
- `zodResolver`를 사용하고, 에러 메시지는 한국어로 작성한다.

### 5.5 Notion SDK (`@notionhq/client`)

- 클라이언트 인스턴스는 서버 모듈에서 **한 번만** 생성해 재사용한다.
- Notion 응답 속성(Property)은 타입 가드 또는 변환 함수를 거쳐 도메인 타입으로 바꾼다.
- SDK 기본 Notion-Version은 `2025-09-03`이다. 데이터베이스 조회는 `databases.query`가 아니라 `dataSources.query`를 사용한다.
- 페이지네이션: 100개를 넘는 블록은 `has_more` / `next_cursor`로 끝까지 조회 (Task 018 완료 조건).

### 5.6 금지된 라이브러리·예시

- `react-window`, `react-virtualized` 등 가상화 라이브러리: 현재 의존성 없음. 도입은 PRD/로드맵 근거가 있을 때만.
- `component-patterns.md`의 `DataFetcher` 렌더 프롭, `Accordion` 컴파운드 예시 등 **스타터 예시는 그대로 복사 금지**.
- 새 npm 패키지 추가 시: 기존 의존성으로 해결 불가함을 확인하고, `package.json` 변경 사항을 사용자에게 보고한다.

---

## 6. Workflow Standards

### 6.1 Task 실행 흐름 (로드맵 기준)

```
[시작]
  │
  ├─ 1. ROADMAP.md에서 현재 Task 번호와 완료 조건 확인
  ├─ 2. 기존 코드 상태 확인 (Glob/Grep으로 관련 파일 확인)
  ├─ 3. 구현 (완료 조건 충족 목표)
  │      └─ API 연동·비즈니스 로직 Task → Playwright MCP 테스트 통과 필수
  ├─ 4. 검증
  │      ├─ npm run check-all   (typecheck + lint + format:check)
  │      └─ npm run build       (빌드 성공)
  ├─ 5. docs/ROADMAP.md 갱신 (Task 완료 시 ✅, Phase 전체 완료 시 Phase 제목에 ✅)
  └─ 6. 단계 완료 보고 후 **중단**하고 사용자 지시를 기다린다
[종료]
```

- **한 번에 여러 Task를 이어서 진행하지 않는다.** 로드맵 원칙: 각 단계 완료 후 중단.
- Task 완료 조건을 충족하지 않으면 ✅ 표시 금지.

### 6.2 검증 명령

| 상황                   | 명령                                                        |
| ---------------------- | ----------------------------------------------------------- |
| 개발 서버              | `npm run dev`                                               |
| 코드 변경 후 최종 확인 | `npm run check-all` → `npm run build` (둘 다 통과해야 완료) |
| 포맷만                 | `npm run format`                                            |
| 린트 자동 수정         | `npm run lint:fix`                                          |

- 검사 실패 시 **실패 로그를 그대로 보고**한다. 실패를 숨기고 완료 처리하지 않는다.

### 6.3 Git

- 브랜치: 작업은 `feature` 브랜치에서 수행. `main` 직접 커밋 금지.
- 커밋 메시지: 한국어, 이모지 + 타입 접두어 (예: `✨ feat:`, `🐛 fix:`, `📝 docs:`, `♻️ refactor:`).
- 커밋·푸시는 **사용자가 요청할 때만** 수행한다.
- `.env`, 키, 토큰이 포함된 파일은 커밋하지 않는다.

---

## 7. Key File Interaction Standards

### 7.1 동시 수정 필수 조합

| 변경 대상                | 함께 수정할 파일                                                                 | 이유                                       |
| ------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------ |
| 헤더 메뉴 항목 추가·변경 | `src/config/navigation.ts` (NAV_ITEMS만)                                         | 데스크톱·모바일 메뉴가 모두 이 배열을 읽음 |
| 새 라우트 추가           | 해당 `src/app/<path>/page.tsx` + 메뉴 필요 시 `navigation.ts` + 로드맵 Task 상태 | 경로 일관성                                |
| 환경 변수 추가           | `.env.example` + `src/lib/env.ts`                                                | 검증 스키마와 예시 파일 불일치 방지        |
| 도메인 타입 필드 변경    | 타입 정의 파일 + 더미 데이터 + Notion 속성 매핑(Task 014 이후)                   | 세 곳이 어긋나면 런타임 오류               |
| 공개 여부 필터 로직 변경 | 목록 조회, 상세 조회, 검색 조회 **모두**                                         | 한 곳만 바꾸면 비공개 항목 노출            |
| Task 완료                | `docs/ROADMAP.md` 체크 표시                                                      | 진행 상황 단일 원천                        |
| 전역 색상 토큰 변경      | `src/app/globals.css` (`:root`와 `.dark` 둘 다)                                  | 라이트/다크 불일치 방지                    |
| 헤더 구조 변경           | `header.tsx` + `main-nav.tsx` + `mobile-nav.tsx`                                 | 데스크톱/모바일 동기화                     |
| 파일 이동·이름 변경      | 해당 파일을 import하는 모든 곳 (Grep으로 확인)                                   | alias 깨짐 방지                            |

### 7.2 단일 원천 (Single Source of Truth)

| 정보                 | 원천 파일                                                    |
| -------------------- | ------------------------------------------------------------ |
| 헤더 메뉴            | `src/config/navigation.ts`                                   |
| 환경 변수 목록       | `.env.example` + `src/lib/env.ts`                            |
| 색상 토큰            | `src/app/globals.css`                                        |
| 로드맵 진행 상태     | `docs/ROADMAP.md`                                            |
| 요구사항·데이터 모델 | `docs/PRD.md`                                                |
| 포맷 규칙            | `.prettierrc`                                                |
| shadcn 설정          | `components.json`                                            |
| 사이트 메타데이터    | `src/app/layout.tsx`의 `metadata` (페이지별 메타는 Task 024) |

### 7.3 가이드 문서와 실제 코드의 불일치

- `docs/guides/*.md`의 예시 중 **실제 파일이 없는 경로·컴포넌트는 생성하지 않는다** (섹션 2 목록 참고).
- 가이드와 이 문서가 충돌하면 **이 문서를 따른다.**

---

## 8. AI Decision-making Standards

### 8.1 작업 판단 트리

```
요청을 받았다
  │
  ├─ 로드맵 Task 범위인가?
  │    ├─ 아니오 → 구현하지 않는다. 사용자에게 Task 번호를 확인한다.
  │    └─ 예 ↓
  │
  ├─ Phase 1~2 작업인가, Phase 3 이후 Notion 연동인가?
  │    ├─ Notion 연동 Task(014 이후) 이전 → Notion SDK 코드 작성 금지, 더미 데이터 사용
  │    └─ 예 ↓
  │
  ├─ 비공개·공개 상태에 영향을 주는가?
  │    └─ 예 → 목록·상세·검색 세 곳 모두 필터 적용 확인
  │
  ├─ 새 파일을 만들어야 하는가?
  │    ├─ shadcn 컴포넌트 → CLI로 추가
  │    ├─ 페이지 전용 → 페이지 폴더 내
  │    └─ 여러 페이지 공유 → components/ 하위 카테고리
  │
  └─ 새 패키지가 필요한가?
       └─ 예 → 기존 의존성으로 불가함을 확인 후 사용자에게 보고
```

### 8.2 우선순위 판단 기준

1. **보안·정보 노출**: API 키, 내부 오류, 비공개 항목 노출은 무조건 최우선 차단
2. **로드맵 Task 범위**: 범위 밖 기능은 구현하지 않음
3. **PRD 명세**: 정렬, 필드, 기능 ID 동작
4. **이 문서의 규칙**
5. **가이드 문서 예시**: 실제 코드와 일치하는 부분만 참고

### 8.3 모호한 요청 처리

- "정리해줘", "개선해줘" 등 범위가 불명확하면: 로드맵 Task 번호를 먼저 찾고, 해당 Task의 완료 조건을 기준으로 삼는다.
- PRD에 없는 값(검색 최대 길이, 캐싱 주기, 테스트 프레임워크 등)은 로드맵 "임의로 정한 사항"의 해당 Task에서 정한다. 그 전에는 임의 값을 고정하지 않고 보고한다.
- 기존 코드가 규칙과 다르면: 이번 작업 범위에 포함된 파일만 규칙에 맞게 고친다. 범위 밖 파일은 수정하지 않고 보고만 한다.

---

## 9. Prohibited Actions

### 9.1 절대 금지

- ❌ `.env` 파일 생성·커밋, 실제 Notion 키·DB ID를 코드·문서에 기록
- ❌ `NEXT_PUBLIC_`로 Notion 키 노출
- ❌ 비공개 항목을 목록·검색·상세에서 노출
- ❌ 로드맵 Task 범위 밖 기능(로그인, 회원가입, 편집 기능, 댓글 등) 구현
- ❌ Phase 1에서 Notion 실연동 코드 작성
- ❌ `main` 브랜치 직접 커밋
- ❌ `npm run check-all` 또는 `npm run build` 실패 상태에서 Task 완료 표시
- ❌ 완료 조건 미충족 상태에서 ROADMAP.md에 ✅ 표시
- ❌ `eslint-disable`, `@ts-ignore`, `@ts-expect-error`로 오류 우회 (사유 없이)

### 9.2 금지 패턴 (예시)

```tsx
// ❌ 하드코딩 색상
<div className="bg-white text-gray-900">

// ✅ 시맨틱 토큰
<div className="bg-background text-foreground">

// ❌ 인라인 스타일
<div style={{ display: 'flex' }}>

// ✅ Tailwind
<div className="flex">

// ❌ 상대 경로
import { Container } from './container'

// ✅ alias
import { Container } from '@/components/layout/container'

// ❌ 클라이언트에서 Notion 직접 호출
'use client'
import { Client } from '@notionhq/client'

// ✅ 서버 모듈에서 호출 후 props로 전달
// src/lib/notion/terms.ts (server only) → page.tsx에서 사용

// ❌ 헤더에 메뉴 하드코딩
<Link href="/terms">용어</Link>   // header.tsx 안에서

// ✅ NAV_ITEMS에 추가
// src/config/navigation.ts
{ title: '용어', href: '/terms' },

// ❌ 오류 메시지에 내부 정보 노출
throw new Error(`Notion query failed: ${JSON.stringify(res)}`)  // 페이지 표시 시

// ✅ 사용자용 안내
return { error: '데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.' }

// ❌ 스타터 예시를 그대로 복사
export default function LoginPage() {}   // 로그인 기능 없음

// ❌ 파일명 snake_case
src/components/user_profile.tsx

// ✅ kebab-case
src/components/user-profile.tsx
```

---

## 10. 체크리스트 (작업 완료 전 확인)

- [ ] 현재 작업이 ROADMAP의 어느 Task인지 식별했다
- [ ] 완료 조건을 모두 충족했다
- [ ] 상대 경로 import가 없다 (`@/` 사용)
- [ ] 색상이 시맨틱 토큰이다
- [ ] 공개 여부 필터가 목록·상세·검색에 적용되었다 (데이터 관련 작업 시)
- [ ] 새 환경 변수면 `.env.example`과 `env.ts`를 함께 수정했다
- [ ] 한국어 주석, 영어 식별자, 세미콜론 없음, 작은따옴표
- [ ] `npm run check-all` 통과
- [ ] `npm run build` 통과 (또는 실패 로그 보고)
- [ ] ROADMAP.md 상태를 실제 완료 조건에 맞게 갱신했다
- [ ] 단계 완료 후 중단하고 보고했다
