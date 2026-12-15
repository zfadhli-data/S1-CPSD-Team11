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


2. 2419593 - CHE ZULFADHLI BIN CHE RUSLAN

Week 10-12 (Feature: Order Notes - v1.0)
- Tool(s) used: Gemini
- What was asked for: Asked how to separate the Order Notes feature into `.js`, `.jsx`, and `.css` files inside `src/features/order-notes/`, integrate quick-select special request chips (`No bag`, `No cutlery`) into `CartItem.jsx` and `CartPage.jsx`, save notes to Firestore (`orderNotes`), and configure `firestore.rules`.

- What was kept, changed, or rejected (with reasoning): Kept the modular files (`OrderNoteInput.jsx`, `OrderNoteDisplay.jsx`, `orderNoteService.js`) inside `src/features/order-notes/` and placed the CSS in `src/index.css` to avoid extra style file clutter. Rejected the initial large `textarea` layout because it broke the cart price alignment, replacing it with a compact single-line input and two quick-select buttons per cart item.

- One thing the AI got wrong (and the fix): The initial `OrderNoteInput` used a relative CSS import (`../index.css`) from two folders deep and a large textarea that squeezed the item price into two lines; I fixed the import path and switched to the compact `.item-special-request` input styling so each cart line stayed aligned.