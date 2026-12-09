import { defineConfig } from 'cf/config'
import * as entrypoint from './worker/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'mercedes-showroom',
    compatibilityDate: '2026-12-01',
    entrypoint,
    observability: { enabled: true },
    assets: {
      // SPA: любые неизвестные пути отдают index.html
      notFoundHandling: 'single-page-application',
      // Запросы к API сначала попадают в Worker, остальное — в статику
      runWorkerFirst: ['/api/*'],
    },
  },
})
