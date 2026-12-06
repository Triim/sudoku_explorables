import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { readFileSync } from 'node:fs'

const experiments: { slug: string }[] = JSON.parse(readFileSync(new URL('./src/experiment-catalog.json', import.meta.url), 'utf8'))

export default defineConfig({
  base: '/sudoku_explorables/',
  plugins: [react(), {
    name: 'laboratory-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        if (!index || index.type !== 'asset') throw new Error('Missing built index.html')
        for (const { slug } of experiments) {
          this.emitFile({ type: 'asset', fileName: `experiments/${slug}/index.html`, source: index.source })
        }
        this.emitFile({ type: 'asset', fileName: '404.html', source: index.source })
      },
    },
  }],
  build: { sourcemap: false },
  test: { include: ['src/**/*.test.ts'] },
})
