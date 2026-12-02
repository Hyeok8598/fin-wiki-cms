import type { Block } from '@/types/block'

import { HeadingBlock } from '@/components/blocks/heading-block'
import { ImageBlock } from '@/components/blocks/image-block'
import { ListBlock } from '@/components/blocks/list-block'
import { ParagraphBlock } from '@/components/blocks/paragraph-block'
import { TableBlock } from '@/components/blocks/table-block'
import { UnsupportedBlock } from '@/components/blocks/unsupported-block'

type BlockRendererProps = {
  blocks: Block[]
}

// 본문 블록 목록을 타입별 컴포넌트로 분기해 렌더링한다
export function BlockRenderer({ blocks }: BlockRendererProps) {
  return (
    <div>
      {blocks.map((block, index) => (
        <BlockItem key={index} block={block} />
      ))}
    </div>
  )
}

type BlockItemProps = {
  block: Block
}

// 블록 한 개를 type에 맞는 컴포넌트로 보낸다
// switch의 default에서 never 검사를 하므로, 새 블록 타입을 추가하면 컴파일 오류로 누락을 알 수 있다
function BlockItem({ block }: BlockItemProps) {
  switch (block.type) {
    case 'heading':
      return <HeadingBlock {...block} />
    case 'paragraph':
      return <ParagraphBlock {...block} />
    case 'list':
      return <ListBlock {...block} />
    case 'table':
      return <TableBlock {...block} />
    case 'image':
      return <ImageBlock {...block} />
    case 'unsupported':
      return <UnsupportedBlock {...block} />
    default: {
      const unreachable: never = block
      return unreachable
    }
  }
}
