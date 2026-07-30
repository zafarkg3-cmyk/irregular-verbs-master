import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// Vite config: React + Tailwind (via postcss.config.js) + installable PWA.
// The PWA plugin generates the service worker and injects the manifest link,
// so the game can be added to an Android home screen and used offline for
// everything except live leaderboard/score sync (which needs internet).
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icons/icon-192.png", "icons/icon-512.png"],
      manifest: {
        name: "Irregular Verbs Master",
        short_name: "Verbs Master",
        description:
          "Inglizcha noto'g'ri fe'llarni o'rganish uchun onlayn viktorina o'yini",
        theme_color: "#14123A",
        background_color: "#14123A",
        display: "standalone",
        orientation: "portrait",
        start_url: "./",
        scope: "./",
        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any maskable",
          },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico}"],
      },
    }),
  ],
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
  },
});
