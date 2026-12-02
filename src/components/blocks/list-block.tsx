import type { ListBlock as ListBlockData } from '@/types/block'

// 목록 블록 (순서 있는 목록과 없는 목록을 같은 컴포넌트에서 처리)
export function ListBlock({ ordered, items }: ListBlockData) {
  const className = 'my-3 ml-6 space-y-1 leading-7'

  if (ordered) {
    return (
      <ol className={`${className} list-decimal`}>
        {items.map((item, index) => (
          <li key={`${index}-${item}`}>{item}</li>
        ))}
      </ol>
    )
  }

  return (
    <ul className={`${className} list-disc`}>
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>{item}</li>
      ))}
    </ul>
  )
}
