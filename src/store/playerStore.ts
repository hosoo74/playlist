import { create } from 'zustand'
import type { Song } from '../types'

// 앱 전체에서 오디오는 하나만 재생한다. (미리듣기든 플레이리스트 재생이든 동시에 한 곡)
const audio = new Audio()
audio.preload = 'none'

interface PlayerState {
  currentSong: Song | null
  playing: boolean
  error: string | null
  queue: Song[] // 플레이리스트 재생 중일 때만 채워진다
  queueIndex: number
  togglePreview: (song: Song) => void
  playQueue: (songs: Song[], startIndex?: number) => void
  toggleQueuePlayback: () => void
  next: () => void
  prev: () => void
  stop: () => void
}

export const usePlayerStore = create<PlayerState>()((set, get) => {
  function start(song: Song) {
    set({ currentSong: song, error: null, playing: true })
    audio.src = song.song
    audio.play().catch(() => {
      // 음원을 불러오지 못해도 화면은 계속 동작한다.
      set({ playing: false, error: '음원을 재생할 수 없습니다. 음원 주소를 확인해 주세요.' })
    })
  }

  audio.addEventListener('ended', () => {
    const { queue, queueIndex } = get()
    if (queue.length > 0 && queueIndex + 1 < queue.length) {
      set({ queueIndex: queueIndex + 1 })
      start(queue[queueIndex + 1])
    } else {
      // 마지막 곡이 끝나면 멈춘다. (반복 재생은 이번 범위 밖)
      set({ playing: false })
    }
  })

  audio.addEventListener('error', () => {
    if (audio.getAttribute('src')) {
      set({ playing: false, error: '음원을 재생할 수 없습니다. 음원 주소를 확인해 주세요.' })
    }
  })

  return {
    currentSong: null,
    playing: false,
    error: null,
    queue: [],
    queueIndex: 0,

    togglePreview: (song) => {
      const { currentSong, playing } = get()
      if (currentSong?.id === song.id && playing) {
        audio.pause()
        set({ playing: false })
        return
      }
      set({ queue: [], queueIndex: 0 })
      start(song)
    },

    playQueue: (songs, startIndex = 0) => {
      if (songs.length === 0) return
      set({ queue: songs, queueIndex: startIndex })
      start(songs[startIndex])
    },

    toggleQueuePlayback: () => {
      const { playing, currentSong } = get()
      if (playing) {
        audio.pause()
        set({ playing: false })
      } else if (currentSong) {
        set({ error: null, playing: true })
        audio.play().catch(() => {
          set({ playing: false, error: '음원을 재생할 수 없습니다. 음원 주소를 확인해 주세요.' })
        })
      }
    },

    next: () => {
      const { queue, queueIndex } = get()
      if (queueIndex + 1 < queue.length) {
        set({ queueIndex: queueIndex + 1 })
        start(queue[queueIndex + 1])
      }
    },

    prev: () => {
      const { queue, queueIndex } = get()
      if (queueIndex > 0) {
        set({ queueIndex: queueIndex - 1 })
        start(queue[queueIndex - 1])
      }
    },

    stop: () => {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      set({ currentSong: null, playing: false, error: null, queue: [], queueIndex: 0 })
    },
  }
})
