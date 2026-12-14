import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import PreviewButton from '../components/PreviewButton'
import Thumbnail from '../components/Thumbnail'
import { formatDuration } from '../lib/format'
import { getSong } from '../lib/songs'
import { usePlaylistStore } from '../store/playlistStore'

export default function SongDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const song = getSong(Number(id))
  const playlists = usePlaylistStore((s) => s.playlists)
  const addSong = usePlaylistStore((s) => s.addSong)

  const [selected, setSelected] = useState('')
  const [message, setMessage] = useState('')

  if (!song) {
    return (
      <EmptyState message="노래를 찾을 수 없습니다.">
        <Link to="/songs" className="btn btn-primary">
          노래 목록으로
        </Link>
      </EmptyState>
    )
  }

  const targetId = selected || playlists[0]?.id || ''

  function handleAdd() {
    if (!song || !targetId) return
    const added = addSong(targetId, song.id)
    const name = playlists.find((p) => p.id === targetId)?.name ?? ''
    setMessage(added ? `'${name}'에 담았습니다.` : `이미 '${name}'에 담겨 있습니다.`)
  }

  return (
    <section>
      <button type="button" className="btn" onClick={() => navigate(-1)}>
        ← 뒤로
      </button>

      <div className="detail">
        <div className="detail-cover">
          <Thumbnail src={song.thumbnail} alt={`${song.name} 앨범 이미지`} />
        </div>
        <div className="detail-body">
          <h1 className="song-name">{song.name}</h1>
          <p className="song-singer">{song.singer}</p>
          <p className="song-duration">{formatDuration(song.duration)}</p>
          <div className="row">
            <PreviewButton song={song} />
            <span className="muted">미리듣기</span>
          </div>

          <div className="add-box">
            <h2>플레이리스트에 담기</h2>
            {playlists.length === 0 ? (
              <p className="muted">
                아직 플레이리스트가 없습니다. <Link to="/playlists/new">새 플레이리스트 만들기</Link>
              </p>
            ) : (
              <div className="row">
                <label htmlFor="target" className="sr-only">
                  담을 플레이리스트
                </label>
                <select
                  id="target"
                  className="input select"
                  value={targetId}
                  onChange={(e) => {
                    setSelected(e.target.value)
                    setMessage('')
                  }}
                >
                  {playlists.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn btn-primary" onClick={handleAdd}>
                  담기
                </button>
              </div>
            )}
            {message && (
              <p className="muted" role="status">
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      <h2>가사</h2>
      <p className="lyrics">{song.lyrics}</p>
    </section>
  )
}
