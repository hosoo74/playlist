// data/songs.json 한 곡의 모양
export interface Song {
  id: number
  name: string
  singer: string
  song: string // 음원 파일 URL
  lyrics: string
  duration: number // 초 단위
  thumbnail: string // 빈 문자열이면 기본 음반 이미지를 보여 준다
}

export interface Playlist {
  id: string
  name: string
  songIds: number[] // 담은 순서 = 재생 순서
}
