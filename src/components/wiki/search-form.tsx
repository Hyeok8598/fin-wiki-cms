import { Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

type SearchFormProps = {
  // 검색 페이지에서 현재 검색어를 입력창에 다시 채운다
  defaultValue?: string
  className?: string
}

// 검색 입력 폼 (F009, F011): GET 요청으로 /search?q=검색어 로 이동한다
export function SearchForm({ defaultValue = '', className }: SearchFormProps) {
  return (
    <form
      action="/search"
      method="get"
      role="search"
      className={cn('flex w-full items-center gap-2', className)}
    >
      <Input
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="용어, 개념, 프로세스 검색"
        aria-label="검색어"
      />
      <Button type="submit" variant="secondary" size="icon">
        <Search className="h-4 w-4" />
        <span className="sr-only">검색</span>
      </Button>
    </form>
  )
}
