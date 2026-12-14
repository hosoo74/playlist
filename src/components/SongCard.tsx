import type { KeyboardEvent, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatDuration } from '../lib/format'
import type { Song } from '../types'
import PreviewButton from './PreviewButton'
import Thumbnail from './Thumbnail'

interface Props {
  song: Song
  /** 카드 오른쪽에 붙는 버튼들(담기, 빼기 등) */
  actions?: ReactNode
  /** false 면 카드를 눌러도 상세 화면으로 가지 않는다 */
  linkToDetail?: boolean
  highlighted?: boolean
  /** false 면 미리듣기 버튼을 숨긴다 (플레이리스트 재생 화면처럼 따로 재생 조작이 있을 때) */
  showPreview?: boolean
}

export default function SongCard({
  song,
  actions,
  linkToDetail = true,
  highlighted = false,
  showPreview = true,
}: Props) {
  const navigate = useNavigate()
  const goDetail = () => navigate(`/songs/${song.id}`)

  function handleKeyDown(e: KeyboardEvent) {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      goDetail()
    }
  }

  return (
    <article
      className={`song-card${linkToDetail ? ' clickable' : ''}${highlighted ? ' highlighted' : ''}`}
      onClick={linkToDetail ? goDetail : undefined}
      onKeyDown={linkToDetail ? handleKeyDown : undefined}
      tabIndex={linkToDetail ? 0 : undefined}
      aria-label={linkToDetail ? `${song.name} 상세 보기` : undefined}
    >
      {/* 미리보기 영역 */}
      <Thumbnail src={song.thumbnail} alt={`${song.name} 앨범 이미지`} />
      <div className="song-info">
        <h3 className="song-name">{song.name}</h3>
        <p className="song-singer">{song.singer}</p>
        <p className="song-duration">{formatDuration(song.duration)}</p>
      </div>
      <div className="song-actions" onClick={(e) => e.stopPropagation()}>
        {showPreview && <PreviewButton song={song} />}
        {actions}
      </div>
    </article>
  )
}
