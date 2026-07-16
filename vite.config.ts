import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png', 'photos/*.svg'],
      manifest: {
        name: 'Japan Trip Planner',
        short_name: 'Japan Trip',
        description: 'Real-time collaborative itinerary, packing list, and expense tracker for our Japan trip.',
        theme_color: '#7FA05A',
        background_color: '#FBF8F1',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        // Itinerary/packing/expense data reads go through Supabase's REST API when
        // online; NetworkFirst lets the UI still fall back to the cached response
        // (and ultimately localStorage, via app state) when the connection drops.
        runtimeCaching: [
          {
            urlPattern: ({ url }: { url: URL }) => url.hostname.endsWith('supabase.co'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'supabase-api',
              networkTimeoutSeconds: 5,
            },
          },
        ],
      },
    }),
  ],
  server: { host: true },
});
