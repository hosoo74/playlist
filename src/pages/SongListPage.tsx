import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import SongCard from '../components/SongCard'
import { songs } from '../lib/songs'
import { usePlaylistStore } from '../store/playlistStore'

type Criteria = 'name' | 'singer' | 'lyrics'

const CRITERIA_LABEL: Record<Criteria, string> = {
  name: '노래제목',
  singer: '가수명',
  lyrics: '가사',
}

export default function SongListPage() {
  const [params] = useSearchParams()
  const addTargetId = params.get('add') // 플레이리스트에서 "노래 추가"로 들어왔을 때만 값이 있다.
  const target = usePlaylistStore((s) => s.playlists.find((p) => p.id === addTargetId))
  const addSong = usePlaylistStore((s) => s.addSong)

  const [query, setQuery] = useState('')
  const [criteria, setCriteria] = useState<Criteria>('name')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q === '') return songs
    return songs.filter((s) => s[criteria].toLowerCase().includes(q))
  }, [query, criteria])

  return (
    <section>
      <div className="page-head">
        <h1>노래 목록</h1>
        {target && (
          <Link to={`/playlists/${target.id}/edit`} className="btn btn-primary">
            담기 끝내기
          </Link>
        )}
      </div>

      {target && (
        <p className="notice" role="status">
          '{target.name}'에 담는 중입니다. 담고 싶은 노래의 [담기]를 눌러 주세요.
        </p>
      )}

      {songs.length === 0 ? (
        <EmptyState message="저장된 노래가 없습니다" />
      ) : (
        <>
          <div className="search-bar">
            <label htmlFor="criteria" className="sr-only">
              검색 기준
            </label>
            <select
              id="criteria"
              className="input select"
              value={criteria}
              onChange={(e) => setCriteria(e.target.value as Criteria)}
            >
              {(Object.keys(CRITERIA_LABEL) as Criteria[]).map((key) => (
                <option key={key} value={key}>
                  {CRITERIA_LABEL[key]}
                </option>
              ))}
            </select>
            <label htmlFor="query" className="sr-only">
              검색어
            </label>
            <input
              id="query"
              className="input"
              type="search"
              value={query}
              placeholder={`${CRITERIA_LABEL[criteria]}(으)로 검색`}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {results.length === 0 ? (
            <EmptyState message="검색 결과가 없습니다." />
          ) : (
            <ul className="card-list">
              {results.map((song) => {
                const added = target?.songIds.includes(song.id) ?? false
                return (
                  <li key={song.id}>
                    <SongCard
                      song={song}
                      actions={
                        target && (
                          <button
                            type="button"
                            className={`btn ${added ? '' : 'btn-primary'}`}
                            disabled={added}
                            onClick={() => addSong(target.id, song.id)}
                          >
                            {added ? '담김' : '담기'}
                          </button>
                        )
                      }
                    />
                  </li>
                )
              })}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
