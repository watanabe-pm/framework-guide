import { globSync } from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages では https://ユーザー名.github.io/リポジトリ名/ で公開されるため、
// base をリポジトリ名に合わせる。リポジトリ名を変えたらここも変える。
const repositoryName = 'framework-guide'

export default defineConfig({
  base: `/${repositoryName}/`,
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      // 見本は CSS が混ざらないよう、1つずつ独立したページにする
      input: ['index.html', ...globSync('samples/*/*.html')],
    },
  },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
