import build from '@hono/vite-build/cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import { defineConfig } from 'vite'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    build(),
    devServer({
      adapter,
      entry: 'src/index.tsx'
    }),
    {
      name: 'copy-static-to-dist',
      closeBundle() {
        const files = [
          'app.css','app-core.js','app-pages.js','app-scores-reports.js',
          'app-init.js','app.js','manifest.json','sw.js'
        ];
        const destDir = resolve('dist/static');
        if (!existsSync(destDir)) mkdirSync(destDir, { recursive: true });
        files.forEach(f => {
          const src = resolve('public/static', f);
          const dest = resolve(destDir, f);
          if (existsSync(src)) copyFileSync(src, dest);
        });
      }
    }
  ],
  build: {
    outDir: 'dist'
  }
})
