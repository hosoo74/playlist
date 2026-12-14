import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePlaylistStore } from '../store/playlistStore'

export default function PlaylistNewPage() {
  const navigate = useNavigate()
  const createPlaylist = usePlaylistStore((s) => s.createPlaylist)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (name.trim() === '') {
      setError('플레이리스트 이름을 입력해 주세요.')
      return
    }
    const id = createPlaylist(name)
    navigate(`/playlists/${id}/edit`, { replace: true })
  }

  return (
    <section className="narrow">
      <h1>새 플레이리스트 만들기</h1>
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="playlist-name">상황에 맞는 이름을 붙여 주세요</label>
        <input
          id="playlist-name"
          className="input"
          type="text"
          value={name}
          maxLength={50}
          placeholder="예) 운동할 때, 비 오는 날, 집중할 때"
          onChange={(e) => {
            setName(e.target.value)
            setError('')
          }}
          autoFocus
        />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <div className="row">
          <button type="submit" className="btn btn-primary">
            만들기
          </button>
          <Link to="/" className="btn">
            취소
          </Link>
        </div>
      </form>
    </section>
  )
}
