import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Playlist } from '../types'

interface PlaylistState {
  playlists: Playlist[]
  createPlaylist: (name: string) => string
  renamePlaylist: (id: string, name: string) => void
  deletePlaylist: (id: string) => void
  /** 담았으면 true, 이미 있어서 건너뛰면 false */
  addSong: (playlistId: string, songId: number) => boolean
  removeSong: (playlistId: string, songId: number) => void
  moveSong: (playlistId: string, songId: number, direction: -1 | 1) => void
}

function newId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const usePlaylistStore = create<PlaylistState>()(
  persist(
    (set, get) => ({
      playlists: [],

      createPlaylist: (name) => {
        const id = newId()
        set((s) => ({ playlists: [...s.playlists, { id, name: name.trim(), songIds: [] }] }))
        return id
      },

      renamePlaylist: (id, name) =>
        set((s) => ({
          playlists: s.playlists.map((p) => (p.id === id ? { ...p, name: name.trim() } : p)),
        })),

      deletePlaylist: (id) => set((s) => ({ playlists: s.playlists.filter((p) => p.id !== id) })),

      addSong: (playlistId, songId) => {
        const target = get().playlists.find((p) => p.id === playlistId)
        if (!target || target.songIds.includes(songId)) return false
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId ? { ...p, songIds: [...p.songIds, songId] } : p,
          ),
        }))
        return true
      },

      removeSong: (playlistId, songId) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId ? { ...p, songIds: p.songIds.filter((id) => id !== songId) } : p,
          ),
        })),

      moveSong: (playlistId, songId, direction) =>
        set((s) => ({
          playlists: s.playlists.map((p) => {
            if (p.id !== playlistId) return p
            const from = p.songIds.indexOf(songId)
            const to = from + direction
            if (from < 0 || to < 0 || to >= p.songIds.length) return p
            const next = [...p.songIds]
            ;[next[from], next[to]] = [next[to], next[from]]
            return { ...p, songIds: next }
          }),
        })),
    }),
    {
      name: 'playlist-service/playlists',
      // 저장된 값이 깨져 있어도 앱이 멈추지 않고 빈 상태로 시작한다.
      merge: (persisted, current) => {
        const list = (persisted as { playlists?: unknown } | undefined)?.playlists
        if (!Array.isArray(list)) return current
        const valid = list.filter(
          (p): p is Playlist =>
            typeof p === 'object' &&
            p !== null &&
            typeof (p as Playlist).id === 'string' &&
            typeof (p as Playlist).name === 'string' &&
            Array.isArray((p as Playlist).songIds),
        )
        return { ...current, playlists: valid }
      },
    },
  ),
)
