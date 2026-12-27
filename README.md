
# S1-CPSD-Team11 — Section 1 Group 11

Live: https://campuseats-team11.web.app

## Members

| Matric | Name | Role | Shop | Feature | Branch | Folder |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2419593 | CHE ZULFADHLI BIN CHE RUSLAN | Setup Lead | Kafe Mahallah Zubair | order-notes | `shop-2419593` | ``src/features/order-notes |
| 2413645 | Syaqeeb | Member | Pinggan Panas | Favourites | `feature-favourites` | `src/features/favourites` |
| 2413483 | Ahmad Irfan Bin Mohd Hasan Basri | Member | Kafe Hasan Basri | Queue Estimator | `feature-queueEstimator` | `src/features/queue-estimator` |
| 2412181 | HADDIF ASJAD BIN AHMAD HADISHAM | Member | Haddif Western Chef | Category Filter | `feature-category-filter` | `src/features/category-filter` |
| 2410829 | Luqman Azhad Bin Nazrulhisam | Member | Barakah Cafe | Shop Search | `shop-2410829` / `feature-shop-search` | `src/features/shop-search` |

## Week 10 — Workbox and Caching Strategies

CampusEats uses `vite-plugin-pwa` and Workbox to generate and manage its service worker.

### Workbox Configuration

- Service worker generation: `generateSW`
- Update strategy: `prompt`
- Precache: JavaScript, CSS, HTML, SVG, PNG and Web App Manifest files.
- Navigation fallback: `/index.html`
- Navigation denylist: `/__/` routes to keep Firebase authentication requests online.

### Runtime Caching

Menu images use the `CacheFirst` strategy with the `menu-images` cache.

- Maximum entries: 60 images.
- Maximum age: 30 days.
- Cacheable response statuses: 0 and 200.

CacheFirst is suitable for menu images because previously cached images can be displayed without downloading them again, reducing network usage and improving loading performance.

### Offline Behaviour

| Request | Handled by | Strategy | Reason |
|---|---|---|---|
| App shell (HTML, JS, CSS) | Workbox precache | Precache | Allows the application to load offline. |
| Page URLs (e.g. `/vendor/:id`, `/orders`) | Navigation fallback | `/index.html` | Loads the React application shell offline; page data may still require a network connection. |
| `/__/auth/` | Navigation denylist | Network only | Firebase authentication requires an online connection. |
| Menu photos | `menu-images` | CacheFirst | Reuses cached images and reduces network usage. |
| Firestore and Firebase Auth | Not intercepted by Workbox runtime caching | Firebase SDK | Remains separate from service worker runtime caching. |

### Update Prompt

CampusEats uses `registerType: 'prompt'` to notify users when a new application version is available. Users can select Reload to activate the update or Close to continue using the current version.

The application also displays an offline-ready notification when the service worker has cached the required resources.

### Personal Feature — Recently Viewed (2410829)

The Recently Viewed feature allows users to revisit menu items from previously visited vendors.

- Stores recently viewed menu items using browser `localStorage`.
- Displays up to four recently viewed menu items on the homepage.
- Stores a maximum of eight menu items.
- Displays menu images, item names, descriptions and prices.
- Provides a View menu link to navigate back to the corresponding vendor menu.
- Menu thumbnails use the Workbox `menu-images` CacheFirst runtime cache.

The feature retains recently viewed items in the same browser. Vendor data still requires a network connection.



## Offline behaviour (v1.1)

| What | Handled by | Strategy / behaviour | Owner |
| ---  | ---        | ---                  | ---   |
| App shell (HTML, JS, CSS, icons) | Precache         | Precache     | Setup lead (2419593) |
| Page URLs (/shop/:id, /orders)   | navigateFallback | index.html   | Setup lead (2419593) |
| /__/auth/ (Google sign-in)       | Denylist         | Network only | Setup lead (2419593) |
| Menu photos                      | menu-images      | CacheFirst   | Setup lead (2419593) |
| Firestore data                   | Firestore cache  | Cached reads, queued writes | Setup lead (2419593) |
| Order notes presets | order-notes-data | StaleWhileRevalidate | 2419593 |
| Order notes screen | Firestore cache | Saved inside queued order ("Waiting to send") | 2419593 |