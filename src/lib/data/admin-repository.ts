import 'server-only'

import { requireAdmin } from '@/lib/auth/admin-session'
import {
  DUMMY_CONCEPTS,
  DUMMY_PROCESSES,
  DUMMY_TERMS,
} from '@/lib/data/dummy-data'
import { loadWikiSnapshot } from '@/lib/data/notion-repository'
import { env } from '@/lib/env'
import type { Concept } from '@/types/concept'
import type { Process } from '@/types/process'
import type { Term } from '@/types/term'

// 관리자 전용 데이터 접근. 비공개 항목을 포함하며, 모든 함수는 먼저 requireAdmin()을 호출한다
// 공개 캐시(getCachedWikiSnapshot)를 거치지 않고 매번 'all' 범위로 직접 읽는다
// 이유: 공개 캐시와 키를 공유하지 않아 비공개 항목이 공개 응답으로 새는 경로를 원천 차단하기 위함

// 전체 항목 조회. dummy 모드에서는 더미 전체(비공개 포함)를 쓴다
async function loadAllItems() {
  if (env.WIKI_DATA_SOURCE === 'dummy') {
    return {
      terms: DUMMY_TERMS,
      concepts: DUMMY_CONCEPTS,
      processes: DUMMY_PROCESSES,
    }
  }
  return loadWikiSnapshot('all')
}

// ID로 항목을 찾는다. 없으면 null
function findById<T extends { id: string }>(items: T[], id: string): T | null {
  return items.find(item => item.id === id) ?? null
}

export async function getAdminTerms(): Promise<Term[]> {
  await requireAdmin()
  return (await loadAllItems()).terms
}

export async function getAdminTermById(id: string): Promise<Term | null> {
  await requireAdmin()
  return findById((await loadAllItems()).terms, id)
}

export async function getAdminConcepts(): Promise<Concept[]> {
  await requireAdmin()
  return (await loadAllItems()).concepts
}

export async function getAdminConceptById(id: string): Promise<Concept | null> {
  await requireAdmin()
  return findById((await loadAllItems()).concepts, id)
}

export async function getAdminProcesses(): Promise<Process[]> {
  await requireAdmin()
  return (await loadAllItems()).processes
}

export async function getAdminProcessById(id: string): Promise<Process | null> {
  await requireAdmin()
  return findById((await loadAllItems()).processes, id)
}
