import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// Group project v1.1 - Setup lead 2419593
export default defineConfig({
  // Split large vendor libraries into separate chunks so the main bundle
  // stays under the 500 kB warning and browsers can cache them independently.
  build: {
    // The Firestore SDK alone is ~556 kB minified and cannot be split further
    // without lazy-loading Firestore, so allow chunks up to 600 kB.
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "firebase-firestore", test: /node_modules[\\/]@firebase[\\/]firestore/, priority: 20 },
            { name: "firebase-auth", test: /node_modules[\\/]@firebase[\\/]auth/, priority: 20 },
            { name: "react", test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icons/apple-touch-icon.png"],
      manifest: {
        name: "CampusEats - team11",
        short_name: "CampusEats",
        description: "Campus order and delivery apps.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: "#00685e",
        background_color: "#f7f8fa",
        icons: [
          {
            src: "/icons/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/icons/maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
        shortcuts: [
          {
            name: "My favourites",
            short_name: "Favourites",
            url: "/favourites",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webmanifest}"],
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/__\//],
        runtimeCaching: [
          // Feature: Order Notes - owner 2419593
          {
            urlPattern: ({ url }) => url.pathname === "/data/order-notes.json",
            handler: "StaleWhileRevalidate",
            options: { cacheName: "order-notes-data" },
          },
          // Feature: Favourites - owner 2413645
          // Feature: Queue Estimator - owner 2413483
          {
            urlPattern: ({ url }) =>
              url.pathname === '/data/queue-estimator.json',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'queue-estimator-data' },
          },
          // Feature: Category Filter - owner 2412181
          {
            urlPattern: ({ url }) =>
              url.pathname === '/data/category-filter.json',

            handler: 'StaleWhileRevalidate',

            options: {
              cacheName: 'category-filter-data',
            },
          },
          // Feature: Shop Search - owner 2410829
          // App: menu photos (links to other sites) - Setup lead 2419593
          {
            urlPattern: ({ request }) => request.destination === "image",
            handler: "CacheFirst",
            options: {
              cacheName: "menu-images",
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
});
