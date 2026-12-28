AI Usage Log

1. 2412181 - HADDIF ASJAD BIN AHMAD HADISHAM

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

2. 2413645 - AHMAD SYAQEEB BIN SUHAIMI

Feature: Favourites (feature-favourites)

- Tool(s) used: Gemini
- What was asked for: Step-by-step guidance to set up the feature branch, write Firestore rules for user favourites, build the favourites hook, button, and page in src/features/favourites/, hook them into MenuItemCard.jsx, App.jsx, and Header.jsx, and fix UI issues during local testing.
- What was kept, changed, or rejected (with reasoning): Kept the modular layout inside src/features/favourites/, added the /favourites route and header link, and changed the favourite button style to btn-outline to match src/index.css.
- One thing that went wrong (and the fix): FavouritesPage.jsx initially imported Link from react-router-dom instead of react-router, and src/index.css had a syntax error and link styling issue that broke page styles until fixed.

3. 2410829 — LUQMAN AZHAD BIN NAZRULHISAM

**Firebase Setup and Configuration**

- **Tool(s) used:** ChatGPT
- **What was asked for:** Step-by-step guidance to configure Firebase services for the CampusEats group project, including Firebase project selection, Firebase Hosting initialization, deployment configuration, Firestore security rules, and Admin access management.
- **What was kept, changed, or rejected (with reasoning):** Used the group Firebase project `campuseats-team11` instead of the separate personal project. Configured Firebase Hosting for the Vite application using the `dist` directory and SPA rewrite configuration. Updated Firestore security rules to support Admin permissions for managing vendors and menus while preserving existing user, favourites, search history, and vendor ownership permissions.
- **One thing the AI got wrong (and the fix):** The initial guidance involved the separate personal Firebase project instead of the group's Firebase project. This was corrected by checking the project's `.env.local` configuration and confirming that `campuseats-team11` was the correct project.

**Feature: Shop Search - v1.0**

- **Tool(s) used:** ChatGPT
- **What was asked for:** Step-by-step guidance and implementation support to develop the Shop Search feature inside `src/features/shop-search/`. This included creating a search interface, implementing search filtering for shop names, locations and menu items, developing recent search history using Firebase Firestore, synchronising user profile information after authentication, and configuring Firestore security rules to protect user data and shop-related search events.
- **What was kept, changed, or rejected (with reasoning):** Kept the modular feature structure inside `src/features/shop-search/`, including `ShopSearch.jsx`, `useShopSearch.js` and `useSearchHistory.js`. Integrated the feature into `HomePage.jsx` and updated the search history hook to store personal search records under each authenticated user's UID. Added `searchEvents` records containing `shopId`, `query` and `createdAt` so search activity could be associated with the relevant shop. Updated `AuthProvider.jsx` to automatically create or update user profile documents in Firestore. Firestore security rules were also expanded to include user profile access, personal search history, vendor ownership verification and shop search event permissions.

**Week 10: Workbox and Caching Strategies**

- **Tool(s) used:** ChatGPT (GPT-6)
- **What was asked for:** Step-by-step guidance to migrate the existing Week 9 hand-written service worker to `vite-plugin-pwa` and Workbox. This included configuring the PWA manifest, precaching application assets, navigation fallback, navigation denylist for Firebase authentication routes, CacheFirst runtime caching for menu images, and implementing an update prompt using `virtual:pwa-register/react`.
- **What was kept, changed, or rejected (with reasoning):** Kept the existing CampusEats application structure, React Router routes, authentication providers, cart functionality, PWA icons and My Orders shortcut. Replaced the hand-written service worker and manifest configuration with `vite-plugin-pwa`. Added Workbox precaching and menu image caching with a 60-entry limit and 30-day expiration. Added `ReloadPrompt.jsx` to notify users about offline readiness and available updates.
- **One thing the AI got wrong (and the fix):** The initial implementation guidance needed to be checked against the actual project files. I inspected the existing manifest, service worker and application structure before making changes, ensuring that existing routes, PWA icons and the My Orders shortcut were preserved. The production build was then tested successfully with Workbox generating the new service worker.

**Personal Feature: Recently Viewed (B5 — 2410829)**

- **Tool(s) used:** ChatGPT (GPT-6)
- **What was asked for:** Guidance to implement a Recently Viewed feature for CampusEats as required by the Week 10 personal feature mapping. This included storing recently viewed menu items in localStorage, displaying them on the homepage, preserving menu images and providing navigation links back to the vendor menu.
- **What was kept, changed, or rejected (with reasoning):** Implemented `RecentlyViewed.jsx` and integrated it into `HomePage.jsx`. Updated `VendorPage.jsx` to save menu items when a vendor page is visited. The feature stores up to eight unique menu items and displays up to four items on the homepage. Menu thumbnails use the existing Workbox `menu-images` CacheFirst strategy.
- **One thing the AI got wrong (and the fix):** The initial localStorage update order allowed older item data to overwrite newer data. This was corrected by changing the update order to prioritise the latest item data.

4. 2413483 - Ahmad Irfan Bin Mohd Hasan Basri

Feature: Queue Estimator

- Tool(s) used: Gemini
- What was asked for: Step by step guidance on structuring the Firestore `onSnapshot` hook and component inside `src/features/queue-estimator/`, configuring the `queueStatus` security rules, and debugging minor issues during local testing.
- What was kept, changed, or rejected (with reasoning): Kept the modular layout inside `src/features/queue-estimator/`, the wait-time formula and styling the card.
- - One thing that went wrong (and the fix): Shops without an `openOrders` field displayed `NaN` in the wait estimate, and saving queue updates failed when `updatedBy` was undefined. I fixed both by adding numeric fallback checks and defaulting `updatedBy` to `null`.


5. Che Zulfadhli bin Che Ruslan

Tool(s) used: Gemini

What was asked for: Help to debug why orders were not going into Firestore properly, trace the data flow from VendorPage.jsx to CartPage.jsx and src/services/orders.js, check firestore.rules for the required order fields, fix the "No items on this menu yet" error on the vendor page, and fix the Could not place order: clearCart is not a function error after checkout — all without breaking other teammates' features. Also asked for help to draft B1-level English sections and Figure 2b for the individual report.

What was kept, changed, or rejected:
-Kept orders.js as it already used Firestore writeBatch with all exact fields required by firestore.rules (studentUid, vendorId, vendorOwnerUid, and status: 'Received').

-Updated VendorPage.jsx to listen to the vendors/{id}/menu subcollection using onSnapshot and wait for both ownerLoading and menuLoading before displaying <MenuList/>. Kept teammates' features (CategoryFilter, QueueEstimator, and RecentlyViewed) unchanged.

-Updated CartPage.jsx to safely check typeof clearCart === 'function' and fall back to calling removeFromCart(line.item.id) for each item, so useCart.js / CartContext.jsx did not need to be modified.

One thing the AI got wrong (and the fix): 
-At first, the AI assumed the project was still saving orders to localStorage and suggested replacing checkout with addDoc, and later guessed that only ownerLoading caused the missing vendorOwnerUid. After checking the actual code (orders.js and useVendors.js), we saw that orders.js already wrote to Firestore and that the real reason the menu was empty was that useVendors.js only loaded the vendors collection, not the vendors/{id}/menu subcollection. This was fixed by adding a separate onSnapshot listener for vendors/{id}/menu inside VendorPage.jsx.