import type { MouseEvent } from 'react'
import { usePlayerStore } from '../store/playerStore'
import type { Song } from '../types'

export default function PreviewButton({ song }: { song: Song }) {
  const currentId = usePlayerStore((s) => s.currentSong?.id)
  const playing = usePlayerStore((s) => s.playing)
  const togglePreview = usePlayerStore((s) => s.togglePreview)
  const active = currentId === song.id && playing

  function handleClick(e: MouseEvent) {
    e.stopPropagation() // 카드 클릭(상세 이동)으로 번지지 않게 한다.
    togglePreview(song)
  }

  return (
    <button
      type="button"
      className="btn btn-icon"
      onClick={handleClick}
      aria-label={`${song.name} 미리듣기 ${active ? '일시정지' : '재생'}`}
    >
      {active ? '⏸' : '▶'}
    </button>
  )
}
