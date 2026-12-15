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

Feature: Shop Search - v1.0

- Tool(s) used:** ChatGPT

- What was asked for: Step-by-step guidance and implementation support to develop the Shop Search feature inside `src/features/shop-search/`. This included creating a search interface, implementing search filtering for shop names, locations and menu items, developing recent search history using Firebase Firestore, synchronising user profile information after authentication, and configuring Firestore security rules to protect user data and shop-related search events.

- What was kept, changed, or rejected (with reasoning): Kept the modular feature structure inside `src/features/shop-search/`, including `ShopSearch.jsx`, `useShopSearch.js` and `useSearchHistory.js`. Integrated the feature into `HomePage.jsx` and updated the search history hook to store personal search records under each authenticated user's UID. Added `searchEvents` records containing `shopId`, `query` and `createdAt` so search activity could be associated with the relevant shop. Updated `AuthProvider.jsx` to automatically create or update user profile documents in Firestore. Firestore security rules were also expanded to include user profile access, personal search history, vendor ownership verification and shop search event permissions.

4. 2413483 - Ahmad Irfan Bin Mohd Hasan Basri

Feature: Queue Estimator

- Tool(s) used: Gemini
- What was asked for: Step by step guidance on structuring the Firestore `onSnapshot` hook and component inside `src/features/queue-estimator/`, configuring the `queueStatus` security rules, and debugging minor issues during local testing.
- What was kept, changed, or rejected (with reasoning): Kept the modular layout inside `src/features/queue-estimator/`, the wait-time formula and styling the card.
- - One thing that went wrong (and the fix): Shops without an `openOrders` field displayed `NaN` in the wait estimate, and saving queue updates failed when `updatedBy` was undefined. I fixed both by adding numeric fallback checks and defaulting `updatedBy` to `null`.