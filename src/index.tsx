import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

// Main app route - serve the SPA
app.get('/*', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#1e3a5f" />
  <meta name="description" content="Varicose Veins Physiotherapy Assessment Platform - SVIMS" />
  <title>VascuPhysio — Varicose Veins Assessment</title>
  <link rel="manifest" href="/static/manifest.json" />
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Font Awesome Icons -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <!-- jsPDF for PDF export -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"></script>
  <!-- Chart.js for dashboard -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: {
              50: '#eff6ff',
              100: '#dbeafe',
              200: '#bfdbfe',
              500: '#2563eb',
              600: '#1d4ed8',
              700: '#1e3a5f',
              800: '#1e3a5f',
              900: '#172554'
            },
            medical: {
              blue: '#1e3a5f',
              teal: '#0f766e',
              red: '#dc2626',
              orange: '#ea580c',
              green: '#16a34a',
              purple: '#7c3aed'
            }
          }
        }
      }
    }
  </script>
  <link rel="stylesheet" href="/static/app.css" />
</head>
<body class="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
  <div id="app"></div>
  <!-- Load modules in dependency order -->
  <script src="/static/app-core.js"></script>
  <script src="/static/app-pages.js"></script>
  <script src="/static/app-scores-reports.js"></script>
  <script src="/static/app-init.js"></script>
</body>
</html>`)
})

export default app
