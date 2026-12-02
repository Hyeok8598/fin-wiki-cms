import type { ProcessStep } from '@/types/process-step'

type ProcessStepListProps = {
  steps: ProcessStep[]
}

// 프로세스 단계 목록 (F007): order 값 기준으로 정렬해 번호와 함께 표시한다
// 조회 계층에서도 정렬하지만, 표시 순서를 보장하기 위해 한 번 더 정렬한다
export function ProcessStepList({ steps }: ProcessStepListProps) {
  const sortedSteps = [...steps].sort((a, b) => a.order - b.order)

  if (sortedSteps.length === 0) {
    return <p className="text-muted-foreground">등록된 단계가 없습니다.</p>
  }

  return (
    <ol className="space-y-4">
      {sortedSteps.map(step => (
        <li key={step.id} className="flex gap-4">
          <span className="bg-primary text-primary-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
            {step.order}
          </span>
          <div className="space-y-1">
            <h3 className="font-semibold">{step.name}</h3>
            <p className="text-muted-foreground leading-7">
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
