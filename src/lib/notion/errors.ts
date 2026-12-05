// Notion 데이터 접근 중 발생한 오류
// 메시지는 고정 문구만 사용해 내부 정보(스택, ID, 토큰)가 외부로 노출되지 않게 한다.
// 원인 정보는 서버 로그 용도로만 보관한다.
export class WikiDataError extends Error {
  readonly internalCause: unknown

  constructor(internalCause?: unknown) {
    super('위키 데이터를 불러오지 못했습니다.')
    this.name = 'WikiDataError'
    this.internalCause = internalCause
  }
}
