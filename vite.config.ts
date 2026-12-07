import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
export default defineConfig({
  base: '/sudoku_explorables/',
  plugins: [react(), {
    name: 'reader-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        if (!index || index.type !== 'asset') throw new Error('Missing built index.html')
        this.emitFile({ type: 'asset', fileName: '404.html', source: index.source })
      },
    },
  }],
  build: { sourcemap: false },
  test: { include: ['src/**/*.test.ts'] },
})
