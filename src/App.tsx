import { useEffect } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import PlaylistEditPage from './pages/PlaylistEditPage'
import PlaylistListPage from './pages/PlaylistListPage'
import PlaylistNewPage from './pages/PlaylistNewPage'
import PlaylistPlayPage from './pages/PlaylistPlayPage'
import SongDetailPage from './pages/SongDetailPage'
import SongListPage from './pages/SongListPage'
import { usePlayerStore } from './store/playerStore'

export default function App() {
  const { pathname } = useLocation()
  const stop = usePlayerStore((s) => s.stop)

  // 화면을 옮기면 재생 중이던 소리를 멈춘다.
  useEffect(() => {
    stop()
  }, [pathname, stop])

  return (
    <div className="app">
      <header className="app-header">
        <NavLink to="/" className="brand">
          🎵 플레이리스트
        </NavLink>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            플레이리스트
          </NavLink>
          <NavLink to="/songs" className={({ isActive }) => (isActive ? 'active' : '')}>
            노래 목록
          </NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<PlaylistListPage />} />
          <Route path="/playlists/new" element={<PlaylistNewPage />} />
          <Route path="/playlists/:id/edit" element={<PlaylistEditPage />} />
          <Route path="/playlists/:id/play" element={<PlaylistPlayPage />} />
          <Route path="/songs" element={<SongListPage />} />
          <Route path="/songs/:id" element={<SongDetailPage />} />
          <Route
            path="*"
            element={
              <p className="muted">
                페이지를 찾을 수 없습니다. <NavLink to="/">처음으로</NavLink>
              </p>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
