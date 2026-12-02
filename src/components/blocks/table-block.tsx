import type { TableBlock as TableBlockData } from '@/types/block'

// 표 블록: 가로 폭이 좁은 화면에서는 표 영역만 가로 스크롤한다
export function TableBlock({ headers, rows }: TableBlockData) {
  return (
    <div className="my-4 overflow-x-auto rounded-md border">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            {headers.map((header, index) => (
              <th key={index} className="px-3 py-2 text-left font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
