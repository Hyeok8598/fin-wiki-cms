import type { ImageBlock as ImageBlockData } from '@/types/block'

// 이미지 블록
// Notion 이미지 URL은 크기를 알 수 없고 외부 호스트이므로 일반 img 태그를 사용한다
export function ImageBlock({ url, caption }: ImageBlockData) {
  return (
    <figure className="my-4 space-y-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={caption} className="h-auto w-full rounded-md" />
      {caption && (
        <figcaption className="text-muted-foreground text-center text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
