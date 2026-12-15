import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

// base เป็น /buy-calc/ เพื่อเปิดผ่าน GitHub Pages ได้
export default defineConfig({
  base: '/buy-calc/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'คำนวณซื้อของก่อสร้าง',
        short_name: 'ซื้อของ',
        description: 'คำนวณรายการซื้อวัสดุก่อสร้างหน้างาน ปัดเป็นหน่วยที่ร้านขาย',
        lang: 'th',
        theme_color: '#1d1b18',
        background_color: '#f5f4f1',
        display: 'standalone',
        start_url: '.',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
})
