# S1-CPSD-Team11 — Section 1 Group 11

**Live Application:** [https://campuseats-team11.web.app](https://campuseats-team11.web.app)

## 1. Group Members

| Matric  | Name                             | Role       | Assigned Shop        | Personal Feature              | Branch                                                                            |
| ------- | -------------------------------- | ---------- | -------------------- | ----------------------------- | --------------------------------------------------------------------------------- |
| 2419593 | CHE ZULFADHLI BIN CHE RUSLAN     | Setup Lead | Kafe Mahallah Zubair | Order Notes                   | `feature-order-notes`                                                             |
| 2413645 | Syaqeeb                          | Member     | Pinggan Panas        | Favourites                    | `feature-favourites`                                                              |
| 2413483 | Ahmad Irfan Bin Mohd Hasan Basri | Member     | Kafe Hasan Basri     | Queue Estimator               | `feature-queueEstimator`                                                          |
| 2412181 | HADDIF ASJAD BIN AHMAD HADISHAM  | Member     | Haddif Western Chef  | Category Filter               | `feature-category-filter`                                                         |
| 2410829 | Luqman Azhad Bin Nazrulhisam     | Member     | Barakah Cafe         | Shop Search & Recently Viewed | `shop-2410829` / `feature-shop-search` / `feature/2410829-recently-viewed-week11` |

---

## 2. Week 10 — Workbox and Caching Strategies

CampusEats uses `vite-plugin-pwa` and Workbox to generate and manage its service worker.

### 2.1 Workbox Configuration

- Service worker generation: `generateSW`
- Update strategy: `prompt`
- Precache: JavaScript, CSS, HTML, SVG, PNG and Web App Manifest files.
- Navigation fallback: `/index.html`
- Navigation denylist: `/__/` routes to keep Firebase authentication requests online.

### 2.2 Runtime Caching

Menu images use the `CacheFirst` strategy with the `menu-images` cache.

- Maximum entries: 60 images.
- Maximum age: 30 days.
- Cacheable response statuses: 0 and 200.

CacheFirst is suitable for menu images because previously cached images can be displayed without downloading them again, reducing network usage and improving loading performance.

### 2.3 Offline Behaviour

| Request                                   | Handled By          | Strategy                      | Reason                                                                                |
| ----------------------------------------- | ------------------- | ----------------------------- | ------------------------------------------------------------------------------------- |
| App shell (HTML, JS, CSS)                 | Workbox precache    | Precache                      | Allows the application shell to load offline.                                         |
| Page URLs (e.g. `/vendor/:id`, `/orders`) | Navigation fallback | `/index.html`                 | Loads the React application shell offline. Page data may still depend on cached data. |
| `/__/auth/`                               | Navigation denylist | Network only                  | Firebase authentication requires an online connection.                                |
| Menu photos                               | `menu-images`       | CacheFirst                    | Reuses previously cached images.                                                      |
| Firestore data                            | Firebase SDK        | Firestore offline persistence | Supports cached reads and queued writes.                                              |

### 2.4 Service Worker Update Prompt

CampusEats uses `registerType: 'prompt'` to notify users when a new application version is available. Users can select Reload to activate the update or Close to continue using the current version.

The application also displays an offline-ready notification when the service worker has cached the required resources.

---

## 3. Personal Feature — Shop Search (2410829)

The Shop Search feature allows users to search for shops available in CampusEats.

- Provides a search function to find available shops.
- Allows users to enter a search query.
- Displays matching shop results based on the search input.

## 4. Personal Feature — Recently Viewed (2410829)

The Recently Viewed feature allows users to revisit menu items they have previously viewed.

### Main Functionality

- Records individual menu items when users click on them.
- Stores recently viewed items using browser `localStorage`.
- Synchronises recently viewed data with Firestore under the user's account.
- Supports offline-first behaviour through local storage and Firestore offline persistence.
- Keeps a maximum of five recently viewed items.
- Provides a **Clear All** function to remove browsing history.
- Automatically hides the section when there are no recorded items.
- Displays the section again when a user views another menu item.
- Allows users to click a recently viewed item to navigate to its corresponding vendor page.

## 4.5 Personal Feature — Favourites (2413645)

The Favourites feature lets signed-in users save and manage favourite menu items from Pinggan Panas and other shops.

- Uses real-time Firestore listeners with metadata changes enabled to detect pending writes and cached reads.
- Shows a waiting-to-sync indicator while offline changes are queued and clears it once synced.
- Favourites data belongs to Firestore (Week 11 offline persistence), so no separate Workbox runtime cache rule is needed.

---

## 5. Week 11 — Offline-First Implementation

Week 11 extends CampusEats with offline capabilities using Firebase Firestore persistence and service worker caching.

### 5.1 Firestore Offline Persistence

Firestore is configured with persistent local caching:

- Uses `persistentLocalCache()`.
- Uses `persistentMultipleTabManager()` to support multiple browser tabs.
- Allows previously retrieved Firestore data to remain available from the local cache.
- Supports queued Firestore writes that can synchronise when the device reconnects.

### 5.2 Online and Offline Status

CampusEats includes an online status hook and an offline notification component.

When the application detects that the user is offline:

- An offline banner is displayed.
- Users are informed that they can access previously loaded content.
- Users are informed that supported changes are saved locally and sent when connectivity returns.

The application also handles situations where shop data is unavailable in the local cache by displaying an appropriate message asking users to reconnect.

### 5.3 Offline Shop and Menu Management

The shop and menu management components use Firestore services to update shop and menu information.

- Shop information can be edited through the Shop Manager form.
- Menu items can be added, edited and deleted through the Menu Manager.
- Menu availability can be updated through the availability checkbox.
- Firestore offline persistence provides the underlying caching and write synchronisation mechanism.

Actual offline write synchronisation should be verified through browser testing with the relevant operations before being considered fully tested.

### 5.4 Offline Behaviour (v1.1)

| What                               | Handled By                          | Strategy / Behaviour                                           | Owner                |
| ---------------------------------- | ----------------------------------- | -------------------------------------------------------------- | -------------------- |
| App shell (HTML, JS, CSS, icons)   | Workbox precache                    | Precache                                                       | Setup Lead (2419593) |
| Page URLs (`/shop/:id`, `/orders`) | Navigation fallback                 | `/index.html`                                                  | Setup Lead (2419593) |
| `/__/auth/` (Google sign-in)       | Navigation denylist                 | Network only                                                   | Setup Lead (2419593) |
| Menu photos                        | `menu-images`                       | CacheFirst                                                     | Setup Lead (2419593) |
| Firestore data                     | Firestore cache                     | Cached reads and queued writes                                 | Setup Lead (2419593) |
| Order notes presets                | `order-notes-data`                  | StaleWhileRevalidate                                           | 2419593              |
| Order notes screen                 | Firestore cache                     | Saved inside queued order ("Waiting to send")                  | 2419593              |
| Recently Viewed                    | `localStorage` and Firestore        | Local storage with Firestore synchronisation                   | 2410829              |
| Favourites                         | Firestore cache and `useFavourites` | Local cache reads and queued writes with waiting-to-sync state | 2413645              |

---

## 6. Week 11 — Offline-First Testing

### 6.1 OfflineBanner Unit Testing

CampusEats uses Vitest and React Testing Library to verify the offline notification component.

The following test cases were implemented:

| Test Case     | Expected Behaviour                                       | Result |
| ------------- | -------------------------------------------------------- | ------ |
| Online state  | Offline banner is not displayed when the user is online. | Passed |
| Offline state | Offline banner is displayed when the user is offline.    | Passed |

### 6.2 Test Execution

Run the automated tests using:

```bash
npm test
```

**Test Results:**

- Test files: 1 passed.
- Total tests: 2 passed.
- Online state: Passed.
- Offline state: Passed.

### 6.3 Build and Code Quality

| Command         | Result                |
| --------------- | --------------------- |
| `npm test`      | Passed — 2/2 tests    |
| `npm run build` | Passed                |
| `npm run lint`  | Passed with 1 warning |

The lint warning relates to an unused `registration` parameter in `src/components/ReloadPrompt.jsx`. It does not prevent the build from completing successfully.

---

## 7. Technologies Used

- React
- Vite
- Firebase Authentication
- Firebase Firestore
- Workbox
- vite-plugin-pwa
- Vitest
- React Testing Library
- JavaScript
- CSS

---

## 8. Running the Project Locally

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

Run automated tests:

```bash
npm test
```

Run lint checks:

```bash
npm run lint
```

---

**Project:** CampusEats  
**Course:** Cross Platform Development  
**Group:** Section 1 — Group 11
