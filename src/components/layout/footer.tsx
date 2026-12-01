import { Container } from '@/components/layout/container'

export function Footer() {
  // 저작연도는 빌드 시점이 아닌 렌더링 시점의 연도를 사용
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t">
      <Container>
        <div className="py-8">
          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              © {currentYear} fin-wiki-cms. 여신 업무 지식 위키.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
