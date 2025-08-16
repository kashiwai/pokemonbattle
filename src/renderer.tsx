import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title }) => {
  return (
    <html lang="ja">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no" />
        <title>{title || 'ポケモンカードバトル'}</title>
        
        {/* PWA Meta Tags */}
        <meta name="description" content="リアルなポケモンカードをスキャンしてオンライン対戦！" />
        <meta name="theme-color" content="#1e40af" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ポケモンカードバトル" />
        
        {/* PWA Icons */}
        <link rel="apple-touch-icon" href="/static/icon-192.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/static/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/static/icon-512.png" />
        <link rel="manifest" href="/static/manifest.json" />
        
        {/* Styles */}
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
        
        {/* Tailwind Config for Pokemon Theme */}
        <script>
          {`tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'pokemon-blue': '#1e40af',
                  'pokemon-yellow': '#fbbf24',
                  'pokemon-red': '#dc2626',
                  'electric': '#f59e0b',
                  'water': '#3b82f6',
                  'fire': '#ef4444',
                  'grass': '#10b981',
                  'psychic': '#8b5cf6',
                  'fighting': '#d97706',
                  'darkness': '#374151',
                  'metal': '#6b7280',
                  'fairy': '#ec4899'
                }
              }
            }
          }`}
        </script>
      </head>
      <body class="bg-gradient-to-br from-pokemon-blue to-blue-800 min-h-screen text-white overflow-x-hidden">
        {children}
        
        {/* Scripts */}
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script src="/static/app.js"></script>
        
        {/* PWA Service Worker Registration */}
        <script>
          {`if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
              navigator.serviceWorker.register('/static/sw.js')
                .then(registration => {
                  console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                  console.log('SW registration failed: ', registrationError);
                });
            });
          }`}
        </script>
      </body>
    </html>
  )
})
