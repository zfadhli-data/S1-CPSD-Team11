AI Usage Log

1. ### 2412181 - HADDIF ASJAD BIN AHMAD HADISHAM

Week 9 (Shop Setup - 2412181-Stall-1)

- Tool(s) used: Gemini
- What was asked for: Step-by-step tutorial how to clone the group repository, where to get .env.local and how to add shop data to vendors.json to prevent error. Ask how to do Pull Request action.
- What was kept, changed, or rejected (with reasoning): Keep the Git branch workflow ('shop-2412181'), README.md table that add my info, and vendors.json format.
- One thing the AI got wrong (and the fix): Give a completely new shop and sample menu items in vendors.json that did not match my actual stall details, fixing it by replacing it with my campuseats week 4 shop data.

Week 10-12 (Feature: Category Filter - v1.0)

- Tool(s) used: Gemini
- What was asked for: Ask to build a Category Filter feature inside 'src/features/category-filter/' and way to connect it to 'VendorPage.jsx'
- What was kept, changed, or rejected (with reasoning): Keep the three new filter files inside 'src/features/category-filter'. Instead of replacing the whole 'VendorPage.jsx', i only add a few lines of code so i wouldnt mess with the entire page code.
- One thing the AI got wrong (and the fix): It told me to put the new filter hook at wrong location which making the web broke and the screen become white, after checking the console, i correct the problem by placing 2 lines of code at their proper place.

Week 11 (Feature: Category Filter — Offline Support, v1.1)

- Tool(s) used: ChatGPT (GPT-6)
- What was asked for: Step-by-step guidance to adapt my existing Category Filter feature for the Week 11 offline-first requirement. This included using Firestore `where` queries to filter cached menu documents, displaying cache status, configuring Workbox caching for supporting feature information, and testing the filter while offline.
- What was kept, changed, or rejected (with reasoning): Kept the existing Category Filter feature and modified its implementation to retrieve available categories dynamically from the vendor's Firestore menu items. Added Firestore `where` queries to retrieve matching menu items and used `fromCache` metadata to display a saved-copy notification. Added a Workbox `StaleWhileRevalidate` rule for the supporting Category Filter JSON file using the `category-filter-data` cache. Tested the feature using the production build and Chrome DevTools offline simulation.
- One thing the AI got wrong (and the fix): The AI initially suggested using hard-coded category names. This would not match every vendor's actual menu categories. I changed the implementation to derive categories dynamically from the menu documents stored in Firestore.

2. ### 2413645 - AHMAD SYAQEEB BIN SUHAIMI

Feature: Favourites (feature-favourites)

- Tool(s) used: Gemini
- What was asked for: Step-by-step guidance to set up the feature branch, write Firestore rules for user favourites, build the favourites hook, button, and page in src/features/favourites/, hook them into MenuItemCard.jsx, App.jsx, and Header.jsx, and fix UI issues during local testing.
- What was kept, changed, or rejected (with reasoning): Kept the modular layout inside src/features/favourites/, added the /favourites route and header link, and changed the favourite button style to btn-outline to match src/index.css.
- One thing that went wrong (and the fix): FavouritesPage.jsx initially imported Link from react-router-dom instead of react-router, and src/index.css had a syntax error and link styling issue that broke page styles until fixed.

Week 9-11 (Favourites Offline Sync & PWA Shortcut)

- Tool(s) used: Gemini
- What was asked for: Review src/features/favourites/ files, vite.config.js, and README.md against Lab 9-11 offline requirements for matric 2413645 and update the AI usage log.
- What was kept, changed, or rejected (with reasoning): Kept the group Workbox config and runtimeCaching rules intact; added the My favourites manifest shortcut, enabled includeMetadataChanges: true with hasPendingWrites and fromCache handling in Favourites, and documented Favourites under Firestore offline persistence in README.md.
- One thing that went wrong (and the fix): Initial formatting responses broke copy-pasting (plain-text rules and nested code fences) before switching to a single fenced markdown block.

### 3. 2410829 — LUQMAN AZHAD BIN NAZRULHISAM

**Firebase Setup and Configuration**

- **Tool(s) used:** ChatGPT (GPT-6)
- **What was asked for:** Step-by-step guidance to configure Firebase services for the CampusEats group project, including Firebase project selection, Firebase Hosting initialization, deployment configuration, Firestore security rules, and Admin access management.
- **What was kept, changed, or rejected (with reasoning):** Used the group Firebase project `campuseats-team11` instead of the separate personal project. Configured Firebase Hosting for the Vite application using the `dist` directory and SPA rewrite configuration. Updated Firestore security rules to support Admin permissions for managing vendors and menus while preserving existing user, favourites, search history, and vendor ownership permissions.
- **One thing the AI got wrong (and the fix):** The initial guidance involved the separate personal Firebase project instead of the group's Firebase project. This was corrected by checking the project's `.env.local` configuration and confirming that `campuseats-team11` was the correct project.

**Feature: Shop Search — v1.0**

- **Tool(s) used:** ChatGPT (GPT-6)
- **What was asked for:** Step-by-step guidance and implementation support to develop the Shop Search feature inside `src/features/shop-search/`. This included creating a search interface, implementing search filtering for shop names, locations and menu items, developing recent search history using Firebase Firestore, synchronising user profile information after authentication, and configuring Firestore security rules to protect user data and shop-related search events.
- **What was kept, changed, or rejected (with reasoning):** Kept the modular feature structure inside `src/features/shop-search/`, including `ShopSearch.jsx`, `useShopSearch.js` and `useSearchHistory.js`. Integrated the feature into `HomePage.jsx` and updated the search history hook to store personal search records under each authenticated user's UID. Added `searchEvents` records containing `shopId`, `query` and `createdAt` so search activity could be associated with the relevant shop. Updated `AuthProvider.jsx` to automatically create or update user profile documents in Firestore. Firestore security rules were also expanded to include user profile access, personal search history, vendor ownership verification and shop search event permissions.
- **One thing the AI got wrong (and the fix):** Some initial implementation suggestions needed adjustment to match the existing project structure and Firestore security rules. I checked the actual project files and modified the implementation to maintain compatibility with the existing authentication and vendor data.

**Week 10: Workbox and Caching Strategies**

- **Tool(s) used:** ChatGPT (GPT-6)
- **What was asked for:** Step-by-step guidance to migrate the existing Week 9 hand-written service worker to `vite-plugin-pwa` and Workbox. This included configuring the PWA manifest, precaching application assets, navigation fallback, navigation denylist for Firebase authentication routes, CacheFirst runtime caching for menu images, and implementing an update prompt using `virtual:pwa-register/react`.
- **What was kept, changed, or rejected (with reasoning):** Kept the existing CampusEats application structure, React Router routes, authentication providers, cart functionality, PWA icons and My Orders shortcut. Replaced the hand-written service worker and manifest configuration with `vite-plugin-pwa`. Added Workbox precaching and menu image caching with a 60-entry limit and 30-day expiration. Added `ReloadPrompt.jsx` to notify users about offline readiness and available updates.
- **One thing the AI got wrong (and the fix):** The initial implementation guidance needed to be checked against the actual project files. I inspected the existing manifest, service worker and application structure before making changes, ensuring that existing routes, PWA icons and the My Orders shortcut were preserved. The production build was then tested successfully with Workbox generating the new service worker.

**Personal Feature: Recently Viewed — Week 11 (2410829)**

- **Tool(s) used:** ChatGPT (GPT-6)
- **What was asked for:** Guidance to implement and improve the Recently Viewed feature for CampusEats. This included tracking individual menu item clicks, storing recently viewed items in browser `localStorage`, synchronising the data with Firestore, displaying the section on the homepage, supporting offline access, and allowing users to revisit previously viewed menu items.
- **What was kept, changed, or rejected (with reasoning):** Kept the modular feature structure inside `src/features/recently-viewed/`, including `RecentlyViewed.jsx`. Integrated the component into `HomePage.jsx` and updated `VendorPage.jsx` and `MenuItemCard.jsx` so individual menu items are recorded when clicked. The feature was updated to retain a maximum of five recently viewed items, provide a Clear All function, hide the section when no items are available, and allow users to navigate back to the corresponding vendor page. Local storage is used for local access, while Firestore synchronisation supports the user's account.
- **One thing the AI got wrong (and the fix):** The initial implementation guidance suggested recording items when a vendor page was visited and initially used a different display limit. This did not match the intended behaviour. I corrected the implementation to record individual menu item clicks and limit the recently viewed list to five items.

**Week 11: Offline-First Implementation and Testing**

- **Tool(s) used:** ChatGPT (GPT-6)
- **What was asked for:** Guidance to improve CampusEats offline functionality, review the Firestore persistent cache configuration, implement offline-aware behaviour in the Shop Manager and Menu Manager components, and create unit tests for the OfflineBanner component using Vitest and React Testing Library.
- **What was kept, changed, or rejected (with reasoning):** Kept the existing Firebase configuration and enabled Firestore persistent local caching using `persistentLocalCache()` and `persistentMultipleTabManager()`. Updated `ShopManager.jsx` and `MenuManager.jsx` to use the existing Firestore service functions for shop and menu management. Added `OfflineBanner.test.jsx` to test the online and offline states of the offline notification component. Added Vitest and the required testing dependencies to `package.json`, together with the `test` and `test:watch` scripts. Updated the README.md to document the offline implementation and testing results.
- **One thing the AI got wrong (and the fix):** The initial Vitest setup failed because the test environment was using Node instead of a browser-like environment. This caused a `document is not defined` error. I fixed it by enabling the `jsdom` environment for the test file.
- **Testing results:** `npm test` passed with 2 out of 2 tests successful. `npm run build` completed successfully, and `npm run lint` completed with zero errors and one existing unused-parameter warning in `ReloadPrompt.jsx`.

4. 2413483 - Ahmad Irfan Bin Mohd Hasan Basri

Feature: Queue Estimator

- Tool(s) used: Gemini
- What was asked for: Step by step guidance on structuring the Firestore `onSnapshot` hook and component inside `src/features/queue-estimator/`, configuring the `queueStatus` security rules, and debugging minor issues during local testing.
- What was kept, changed, or rejected (with reasoning): Kept the modular layout inside `src/features/queue-estimator/`, the wait-time formula and styling the card.
- One thing that went wrong (and the fix): Shops without an `openOrders` field displayed `NaN` in the wait estimate, and saving queue updates failed when `updatedBy` was undefined. I fixed both by adding numeric fallback checks and defaulting `updatedBy` to `null`.

5. Che Zulfadhli bin Che Ruslan

Tool(s) used: Gemini

What was asked for: Help to debug why orders were not going into Firestore properly, trace the data flow from VendorPage.jsx to CartPage.jsx and src/services/orders.js, check firestore.rules for the required order fields, fix the "No items on this menu yet" error on the vendor page, and fix the Could not place order: clearCart is not a function error after checkout — all without breaking other teammates' features. Also asked for help to draft B1-level English sections and Figure 2b for the individual report.

What was kept, changed, or rejected:
-Kept orders.js as it already used Firestore writeBatch with all exact fields required by firestore.rules (studentUid, vendorId, vendorOwnerUid, and status: 'Received').

-Updated VendorPage.jsx to listen to the vendors/{id}/menu subcollection using onSnapshot and wait for both ownerLoading and menuLoading before displaying <MenuList/>. Kept teammates' features (CategoryFilter, QueueEstimator, and RecentlyViewed) unchanged.

-Updated CartPage.jsx to safely check typeof clearCart === 'function' and fall back to calling removeFromCart(line.item.id) for each item, so useCart.js / CartContext.jsx did not need to be modified.

One thing the AI got wrong (and the fix):
-At first, the AI assumed the project was still saving orders to localStorage and suggested replacing checkout with addDoc, and later guessed that only ownerLoading caused the missing vendorOwnerUid. After checking the actual code (orders.js and useVendors.js), we saw that orders.js already wrote to Firestore and that the real reason the menu was empty was that useVendors.js only loaded the vendors collection, not the vendors/{id}/menu subcollection. This was fixed by adding a separate onSnapshot listener for vendors/{id}/menu inside VendorPage.jsx.
