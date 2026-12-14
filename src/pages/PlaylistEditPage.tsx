import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import SongCard from '../components/SongCard'
import { getSong } from '../lib/songs'
import { usePlaylistStore } from '../store/playlistStore'

export default function PlaylistEditPage() {
  const { id = '' } = useParams()
  const playlist = usePlaylistStore((s) => s.playlists.find((p) => p.id === id))
  const renamePlaylist = usePlaylistStore((s) => s.renamePlaylist)
  const removeSong = usePlaylistStore((s) => s.removeSong)
  const moveSong = usePlaylistStore((s) => s.moveSong)

  const [name, setName] = useState(playlist?.name ?? '')
  const [message, setMessage] = useState('')

  useEffect(() => {
    setName(playlist?.name ?? '')
  }, [playlist?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!playlist) {
    return (
      <EmptyState message="플레이리스트를 찾을 수 없습니다.">
        <Link to="/" className="btn btn-primary">
          플레이리스트 목록으로
        </Link>
      </EmptyState>
    )
  }

  function handleRename(e: FormEvent) {
    e.preventDefault()
    if (!playlist) return
    if (name.trim() === '') {
      setMessage('플레이리스트 이름을 입력해 주세요.')
      return
    }
    renamePlaylist(playlist.id, name)
    setMessage('이름을 저장했습니다.')
  }

  const last = playlist.songIds.length - 1

  return (
    <section>
      <div className="page-head">
        <h1>플레이리스트 수정</h1>
        <Link to="/" className="btn btn-primary">
          완료
        </Link>
      </div>

      <form onSubmit={handleRename} className="form inline-form">
        <label htmlFor="rename" className="sr-only">
          플레이리스트 이름
        </label>
        <input
          id="rename"
          className="input"
          type="text"
          value={name}
          maxLength={50}
          onChange={(e) => {
            setName(e.target.value)
            setMessage('')
          }}
        />
        <button type="submit" className="btn">
          이름 저장
        </button>
      </form>
      {message && (
        <p className="muted" role="status">
          {message}
        </p>
      )}

      <div className="page-head sub">
        <h2>담은 노래 {playlist.songIds.length}곡</h2>
        <Link to={`/songs?add=${playlist.id}`} className="btn">
          노래 추가
        </Link>
      </div>

      {playlist.songIds.length === 0 ? (
        <EmptyState message="아직 담은 노래가 없습니다.">
          <Link to={`/songs?add=${playlist.id}`} className="btn btn-primary">
            노래 추가
          </Link>
        </EmptyState>
      ) : (
        <ul className="card-list">
          {playlist.songIds.map((songId, index) => {
            const song = getSong(songId)
            return (
              <li key={songId}>
                {song ? (
                  <SongCard
                    song={song}
                    actions={
                      <>
                        <button
                          type="button"
                          className="btn btn-icon"
                          disabled={index === 0}
                          onClick={() => moveSong(playlist.id, songId, -1)}
                          aria-label={`${song.name} 위로 이동`}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="btn btn-icon"
                          disabled={index === last}
                          onClick={() => moveSong(playlist.id, songId, 1)}
                          aria-label={`${song.name} 아래로 이동`}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => removeSong(playlist.id, songId)}
                        >
                          빼기
                        </button>
                      </>
                    }
                  />
                ) : (
                  <div className="song-card missing">
                    <p className="song-name">노래 목록에서 사라진 곡입니다.</p>
                    <button type="button" className="btn btn-danger" onClick={() => removeSong(playlist.id, songId)}>
                      빼기
                    </button>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
