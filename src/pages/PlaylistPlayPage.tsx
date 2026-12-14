import { Link, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import SongCard from '../components/SongCard'
import { getSong } from '../lib/songs'
import { usePlayerStore } from '../store/playerStore'
import { usePlaylistStore } from '../store/playlistStore'
import type { Song } from '../types'

export default function PlaylistPlayPage() {
  const { id = '' } = useParams()
  const playlist = usePlaylistStore((s) => s.playlists.find((p) => p.id === id))

  const currentSong = usePlayerStore((s) => s.currentSong)
  const playing = usePlayerStore((s) => s.playing)
  const error = usePlayerStore((s) => s.error)
  const queue = usePlayerStore((s) => s.queue)
  const queueIndex = usePlayerStore((s) => s.queueIndex)
  const playQueue = usePlayerStore((s) => s.playQueue)
  const toggleQueuePlayback = usePlayerStore((s) => s.toggleQueuePlayback)
  const next = usePlayerStore((s) => s.next)
  const prev = usePlayerStore((s) => s.prev)

  if (!playlist) {
    return (
      <EmptyState message="플레이리스트를 찾을 수 없습니다.">
        <Link to="/" className="btn btn-primary">
          플레이리스트 목록으로
        </Link>
      </EmptyState>
    )
  }

  const songs = playlist.songIds.map(getSong).filter((s): s is Song => s !== undefined)

  if (songs.length === 0) {
    return (
      <section>
        <h1>{playlist.name}</h1>
        <EmptyState message="곡이 없는 플레이리스트는 재생할 수 없습니다.">
          <Link to={`/songs?add=${playlist.id}`} className="btn btn-primary">
            노래 추가
          </Link>
        </EmptyState>
      </section>
    )
  }

  const inThisQueue = queue.length > 0 && queue[queueIndex]?.id === currentSong?.id
  const isPlayingHere = inThisQueue && playing

  function handleMainButton() {
    if (inThisQueue) toggleQueuePlayback()
    else playQueue(songs, 0)
  }

  return (
    <section>
      <div className="page-head">
        <h1>{playlist.name}</h1>
        <Link to="/" className="btn">
          목록으로
        </Link>
      </div>

      <div className="player">
        <p className="player-now">
          {inThisQueue && currentSong ? (
            <>
              <strong>{currentSong.name}</strong>
              <span className="muted"> · {currentSong.singer}</span>
            </>
          ) : (
            <span className="muted">재생 버튼을 눌러 시작하세요.</span>
          )}
        </p>
        <div className="row">
          <button type="button" className="btn btn-icon" onClick={prev} disabled={!inThisQueue || queueIndex === 0} aria-label="이전 곡">
            ⏮
          </button>
          <button type="button" className="btn btn-primary" onClick={handleMainButton}>
            {isPlayingHere ? '⏸ 일시정지' : '▶ 재생'}
          </button>
          <button
            type="button"
            className="btn btn-icon"
            onClick={next}
            disabled={!inThisQueue || queueIndex >= queue.length - 1}
            aria-label="다음 곡"
          >
            ⏭
          </button>
        </div>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </div>

      <ul className="card-list">
        {songs.map((song, index) => (
          <li key={song.id}>
            <SongCard
              song={song}
              linkToDetail={false}
              showPreview={false}
              highlighted={inThisQueue && currentSong?.id === song.id}
              actions={
                <button type="button" className="btn" onClick={() => playQueue(songs, index)}>
                  이 곡부터
                </button>
              }
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
