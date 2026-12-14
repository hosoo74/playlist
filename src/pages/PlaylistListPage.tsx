import { Link, useNavigate } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import { usePlaylistStore } from '../store/playlistStore'

export default function PlaylistListPage() {
  const navigate = useNavigate()
  const playlists = usePlaylistStore((s) => s.playlists)
  const deletePlaylist = usePlaylistStore((s) => s.deletePlaylist)

  // 저장된 플레이리스트가 하나도 없으면 화면 중앙에 큰 버튼만 보여 준다.
  if (playlists.length === 0) {
    return (
      <div className="center-screen">
        <EmptyState>
          <button type="button" className="btn btn-primary btn-hero" onClick={() => navigate('/playlists/new')}>
            새 플레이리스트 만들기
          </button>
        </EmptyState>
      </div>
    )
  }

  function handleDelete(id: string, name: string) {
    if (window.confirm(`'${name}' 플레이리스트를 삭제할까요? 삭제하면 되돌릴 수 없습니다.`)) {
      deletePlaylist(id)
    }
  }

  return (
    <section>
      <div className="page-head">
        <h1>내 플레이리스트</h1>
        <Link to="/playlists/new" className="btn btn-primary">
          새 플레이리스트 만들기
        </Link>
      </div>
      <ul className="card-list">
        {playlists.map((p) => (
          <li key={p.id} className="playlist-card">
            <div className="playlist-info">
              <h3 className="playlist-name">{p.name}</h3>
              <p className="muted">{p.songIds.length}곡</p>
            </div>
            <div className="playlist-actions">
              <Link to={`/playlists/${p.id}/play`} className="btn btn-primary">
                재생
              </Link>
              <Link to={`/playlists/${p.id}/edit`} className="btn">
                수정
              </Link>
              <button type="button" className="btn btn-danger" onClick={() => handleDelete(p.id, p.name)}>
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
