import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'اِطْمَئِنّ — ليطمئن قلبك',
        short_name: 'اِطْمَئِنّ',
        description:
          'رفيق طبيب الامتياز في مصر — جرعات إكلينيكية يومية ومراجعة متباعدة تعمل أوفلاين في الاستقبال',
        lang: 'ar',
        dir: 'rtl',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F4F8FC',
        theme_color: '#F4F8FC',
        categories: ['medical', 'education', 'productivity'],
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        navigateFallbackDenylist: [/^\/api\//, /^\/data\//],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
          {
            urlPattern: /\/data\/egyptian-drugs-.*\.json$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'etmaen-drugs-db-v1',
              expiration: {
                maxEntries: 6,
                maxAgeSeconds: 60 * 60 * 24 * 90,
              },
              cacheableResponse: {
                statuses: [200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (
            norm.includes('/node_modules/react/') ||
            norm.includes('/node_modules/react-dom/') ||
            norm.includes('/node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (norm.includes('/node_modules/lucide-react/')) {
            return 'vendor-icons';
          }
          if (norm.includes('/node_modules/@supabase/')) {
            return 'vendor-supabase';
          }
          if (
            norm.includes('/node_modules/@ui-sdk/') ||
            norm.includes('/src/components/liquid-glass/')
          ) {
            return 'vendor-liquid-glass';
          }
          if (norm.includes('/src/data/pediatricsCurriculum')) {
            return 'data-pediatrics';
          }
          if (norm.includes('/src/data/rxTemplates')) {
            return 'data-rx';
          }
          if (norm.includes('/src/data/medicalGlossary')) {
            return 'data-glossary';
          }
          if (
            norm.includes('/src/data/seedTopics') ||
            norm.includes('/src/data/extraSeedTopics') ||
            norm.includes('/src/data/topicStationsMap') ||
            norm.includes('/src/data/egyptianDrugFormulary') ||
            norm.includes('/src/data/proceduresData')
          ) {
            return 'data-medical';
          }
        },
      },
    },
  },
});
