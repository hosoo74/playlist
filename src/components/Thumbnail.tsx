import { useState } from 'react'

// 앨범 이미지가 없을 때 보여 주는 기본 음반 이미지(LP 판 모양)
function DefaultAlbumImage() {
  return (
    <svg
      className="thumb-img"
      viewBox="0 0 100 100"
      role="img"
      aria-label="대중적인 음반 이미지"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="albumBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c5ce7" />
          <stop offset="1" stopColor="#fd79a8" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#albumBg)" />
      <circle cx="50" cy="50" r="36" fill="#1e1e2a" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#3a3a4d" strokeWidth="1" />
      <circle cx="50" cy="50" r="21" fill="none" stroke="#3a3a4d" strokeWidth="1" />
      <circle cx="50" cy="50" r="13" fill="#fdcb6e" />
      <circle cx="50" cy="50" r="2.5" fill="#1e1e2a" />
    </svg>
  )
}

interface Props {
  src: string
  alt: string
}

export default function Thumbnail({ src, alt }: Props) {
  const [failed, setFailed] = useState(false)
  // 빈 문자열이거나 이미지를 불러오지 못하면 기본 음반 이미지를 보여 준다.
  const useDefault = src.trim() === '' || failed

  return (
    <div className="thumb">
      {useDefault ? (
        <DefaultAlbumImage />
      ) : (
        <img className="thumb-img" src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  )
}
