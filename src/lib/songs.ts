// 노래 데이터를 읽는 유일한 파일.
// data/songs.json 의 JSON 배열만 읽는다. 다른 곳에 노래 데이터를 넣거나 외부 API로 가져오지 않는다.
import rawSongs from '../../data/songs.json'
import type { Song } from '../types'

function isSong(value: unknown): value is Song {
  if (typeof value !== 'object' || value === null) return false
  const s = value as Record<string, unknown>
  return (
    typeof s.id === 'number' &&
    typeof s.name === 'string' &&
    typeof s.singer === 'string' &&
    typeof s.song === 'string' &&
    typeof s.lyrics === 'string' &&
    typeof s.duration === 'number' &&
    typeof s.thumbnail === 'string'
  )
}

// 배열이 아니거나 모양이 틀린 항목은 걸러 내고, 같은 id는 첫 번째만 쓴다.
function loadSongs(data: unknown): Song[] {
  if (!Array.isArray(data)) return []
  const seen = new Set<number>()
  const result: Song[] = []
  for (const item of data) {
    if (isSong(item) && !seen.has(item.id)) {
      seen.add(item.id)
      result.push(item)
    }
  }
  return result
}

export const songs: Song[] = loadSongs(rawSongs)

const songById = new Map(songs.map((s) => [s.id, s]))

export function getSong(id: number): Song | undefined {
  return songById.get(id)
}
