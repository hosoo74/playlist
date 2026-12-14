import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true, // 3000번이 사용 중이면 다른 포트로 넘어가지 않고 오류로 알려 준다.
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
