import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  // GitHub Pages 는 https://<계정>.github.io/playlist/ 아래에 올라가므로 빌드할 때만 하위 경로를 쓴다.
  base: command === 'build' ? '/playlist/' : '/',
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true, // 3000번이 사용 중이면 다른 포트로 넘어가지 않고 오류로 알려 준다.
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
}))
