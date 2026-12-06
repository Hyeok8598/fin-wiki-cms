import type {
  BlockObjectResponse,
  RichTextItemResponse,
  TableBlockObjectResponse,
} from '@notionhq/client'
import { APIResponseError, isFullBlock } from '@notionhq/client'

import { env } from '@/lib/env'
import { DUMMY_BLOCKS } from '@/lib/data/dummy-blocks'
import { WikiDataError } from '@/lib/notion/errors'
import { getNotionClient } from '@/lib/notion/client'
import type { Block, ListBlock } from '@/types/block'

// Notion blocks.children.list 한 번에 가져올 수 있는 최대 개수
const PAGE_SIZE = 100

function joinRichText(items: RichTextItemResponse[]): string {
  return items.map(item => item.plain_text).join('')
}

// 블록의 자식 블록을 커서 기반으로 끝까지 가져온다
async function listAllChildren(
  blockId: string
): Promise<BlockObjectResponse[]> {
  const notion = getNotionClient()
  const children: BlockObjectResponse[] = []
  let cursor: string | undefined

  do {
    const response = await notion.blocks.children.list({
      block_id: blockId,
      start_cursor: cursor,
      page_size: PAGE_SIZE,
    })

    for (const result of response.results) {
      if (isFullBlock(result)) {
        children.push(result)
      }
    }

    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined
  } while (cursor)

  return children
}

// 표 블록은 행 정보가 자식 블록(table_row)에 있으므로 따로 가져온다
async function mapTable(block: TableBlockObjectResponse): Promise<Block> {
  const rowBlocks = await listAllChildren(block.id)
  const cellRows = rowBlocks.flatMap(row =>
    row.type === 'table_row'
      ? [row.table_row.cells.map(cell => joinRichText(cell))]
      : []
  )

  // 첫 행이 열 제목이면 헤더로 분리하고, 아니면 헤더 없이 모든 행을 본문으로 둔다
  if (block.table.has_column_header && cellRows.length > 0) {
    const [headers, ...rows] = cellRows
    return { type: 'table', headers, rows }
  }
  return { type: 'table', headers: [], rows: cellRows }
}

// 한 블록을 본문 블록 타입으로 바꾼다. 목록 묶기는 호출 측에서 처리한다
async function mapBlock(block: BlockObjectResponse): Promise<Block> {
  switch (block.type) {
    case 'heading_1':
      return {
        type: 'heading',
        level: 1,
        text: joinRichText(block.heading_1.rich_text),
      }
    case 'heading_2':
      return {
        type: 'heading',
        level: 2,
        text: joinRichText(block.heading_2.rich_text),
      }
    case 'heading_3':
      return {
        type: 'heading',
        level: 3,
        text: joinRichText(block.heading_3.rich_text),
      }
    case 'paragraph':
      return {
        type: 'paragraph',
        text: joinRichText(block.paragraph.rich_text),
      }
    case 'table':
      return mapTable(block)
    case 'image': {
      // 외부 이미지는 원래 URL, Notion 업로드 파일은 만료되는 임시 URL이다
      const url =
        block.image.type === 'external'
          ? block.image.external.url
          : block.image.file.url
      return { type: 'image', url, caption: joinRichText(block.image.caption) }
    }
    default:
      // MVP 범위 밖 블록은 내용 없이 종류 이름만 남긴다
      return { type: 'unsupported', originalType: block.type }
  }
}

// 페이지 본문 블록을 Block 배열로 변환한다
// 연속된 글머리 기호/번호 목록 항목은 하나의 list 블록으로 묶고, 원래 순서를 유지한다
export async function getPageBlocks(pageId: string): Promise<Block[]> {
  // E2E 테스트 전용: 더미 데이터 모드에서는 Notion 본문 대신 더미 블록을 쓴다
  if (env.WIKI_DATA_SOURCE === 'dummy') return DUMMY_BLOCKS

  try {
    const children = await listAllChildren(pageId)
    const blocks: Block[] = []
    let openList: ListBlock | null = null

    for (const block of children) {
      if (
        block.type === 'bulleted_list_item' ||
        block.type === 'numbered_list_item'
      ) {
        const ordered = block.type === 'numbered_list_item'
        const text = joinRichText(
          ordered
            ? block.numbered_list_item.rich_text
            : block.bulleted_list_item.rich_text
        )

        if (openList && openList.ordered === ordered) {
          openList.items.push(text)
        } else {
          openList = { type: 'list', ordered, items: [text] }
          blocks.push(openList)
        }
        continue
      }

      openList = null
      blocks.push(await mapBlock(block))
    }

    return blocks
  } catch (error) {
    // 서버 로그에는 오류 코드만 남기고, 호출 측에는 고정 메시지만 전달한다
    const code = error instanceof APIResponseError ? error.code : 'unknown'
    console.error('[notion] 본문 블록 조회 실패:', code)
    throw error instanceof WikiDataError ? error : new WikiDataError(error)
  }
}
