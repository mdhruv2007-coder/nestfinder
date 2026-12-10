# NestFinder: Master Project Brief

**Goal:** Property buyers and renters search and compare available properties.
**Context:** 6-hour hackathon. Function over design. Layout and flow inspired by NoBroker/Magicbricks, with our own name, logo and content.

---

## PART A: For the team (how it works)

**What it does**
1. User picks **Buy** or **Rent**, picks a city, optionally types a locality, and searches.
2. Results can be filtered (budget, BHK, property type, furnishing) and sorted (newest, price low/high).
3. A property opens into a detail page with photos, specs, amenities and **Contact Owner**.
4. User can **shortlist** any number of properties and **compare** up to 3 side by side.

**How it works**
- It is a React single page app: the browser swaps pages without reloading.
- There is **no backend**. Listings are sample data in one JSON file.
- Search choices are stored in the URL (e.g. `/search?type=rent&city=Pune&bhk=2`), so refresh and back button keep them.
- Filtering is plain JavaScript over the JSON array.
- Shortlist and compare IDs are shared across pages using React Context and saved in `localStorage`.
- Contact Owner validates the form and shows a success message. Nothing is actually sent.

**Terms:** *Component* = reusable UI block. *Route* = URL mapped to a page. *State* = data that re-draws the screen when changed. *localStorage* = small storage inside the browser.

**Future scope:** backend and database, login, map view, owner property posting.

---

## PART B: Final look

White background, teal accent `#0f766e`, gray borders, rounded cards, system font.

```
HOME                                  SEARCH
[NestFinder]   Buy Rent Shortlist(n)  [Navbar]
+----------------------------------+  [Search bar]
|   Find your next home            |  +--------+  12 results   [Sort v]
|   (Buy)(Rent)                    |  |Filters |  [img | title, price  ]
|   [City v][Locality....][Search] |  | Budget |  [    | BHK, sqft     ]
+----------------------------------+  | BHK    |  [    | Save  Compare ]
 Popular localities (chips)           | Type   |  [next card...]
 Featured properties (6 cards)        | Furnish|
[Footer]                              +--------+
```
- **Detail:** large photo + thumbnails, title, price, deposit (rent), spec grid, amenity chips, Save, Compare, Contact Owner.
- **Compare:** table, one column per property: photo, price, price/sqft, deposit, locality, BHK, area, furnishing, type, amenities, remove.
- **Compare bar:** fixed at bottom when 1+ selected: "2 of 3 selected, Compare, Clear".
- **Mobile:** filters toggle open/closed, cards stack, compare table scrolls sideways.

---

## PART C: Technical specification

**Stack:** React (JavaScript, `.jsx`), Vite, `react-router` (import from `"react-router"`), Tailwind CSS v4 via `@tailwindcss/vite` (`@import "tailwindcss";`, no tailwind config file). Node 22.12+. No other libraries.

**Setup (Phase 0, run once)**
```
npm create vite@latest nestfinder -- --template react --no-interactive
cd nestfinder
npm install
npm install react-router tailwindcss @tailwindcss/vite
node -e "['docs','public/img','src/data','src/lib','src/components','src/pages'].forEach(d=>require('fs').mkdirSync(d,{recursive:true}))"
npm run dev
```
Put 8 free stock house photos in `public/img/` named `home1.jpeg` to `home8.jpeg`.

**Structure**
```
nestfinder/
  docs/PROJECT_BRIEF.md
  public/img/home1.jpeg ... home8.jpeg
  vite.config.js
  src/
    main.jsx  App.jsx  index.css
    data/properties.json
    lib/        format.js  filters.js  AppContext.jsx
    components/ Navbar Footer PropertyCard CompareBar SearchBar FilterPanel ContactModal (.jsx)
    pages/      Home Search PropertyDetail Compare Shortlist NotFound (.jsx)
```

**Data:** `properties.json` is an array of 42 items, 14 each in Pune, Bengaluru, Hyderabad, with 4 localities per city, 7 rent + 7 buy per city, varied BHK/type/furnishing.
```json
{"id":1,"title":"2 BHK Apartment in Baner","type":"rent","city":"Pune","locality":"Baner",
"price":28000,"deposit":100000,"bhk":2,"area":1050,"furnishing":"Semi","propertyType":"Apartment",
"amenities":["Parking","Lift","Gym"],"images":["/img/home1.jpeg","/img/home2.jpeg"],
"description":"Short text.","ownerName":"Sample Owner","postedOn":"2026-11-20"}
```
- `type`: `rent` | `buy`. `price`: INR per month (rent) or total (buy). `deposit`: 0 for buy.
- `bhk`: 1-4. `furnishing`: `Unfurnished` | `Semi` | `Full`. `propertyType`: `Apartment` | `Villa` | `Independent House`.

**Contracts (do not rename)**

`lib/format.js` (named exports)
- `formatPrice(property)` → `₹28,000/month`, `₹85 Lakh`, `₹1.2 Cr`
- `pricePerSqft(property)` → formatted string for buy, `-` for rent

`lib/filters.js`
- `filterProperties(list, f)` where `f = {type, city, locality, minPrice, maxPrice, bhk, propertyType, furnishing, sort}`; all strings, empty = ignore; locality is case-insensitive partial match; `bhk="4"` means 4+; `sort` = `newest` (default) | `price_asc` | `price_desc`. Returns a new array.
- URL query keys are the same as the `f` keys.

`lib/AppContext.jsx`
- exports `AppProvider`, `useApp()`
- `useApp()` → `{shortlist, compare, toggleShortlist(id), toggleCompare(id), clearCompare()}`
- `shortlist`, `compare` are arrays of numeric ids. Compare max 3, same `type` only; `toggleCompare` returns an error string if refused, else `null`.
- localStorage keys: `nf_shortlist`, `nf_compare`. Wrap reads/writes in try/catch.

Components (default exports)
- `PropertyCard({property})`: links to detail, Save and Compare buttons, gray fallback if image fails.
- `SearchBar({initial})`: navigates to `/search?...`
- `FilterPanel({filters, onChange})`: `onChange(key, value)`; budget options differ for rent and buy.
- `ContactModal({property, open, onClose})`: name required, phone 10 digits.
- `Navbar`, `Footer`, `CompareBar`: no props.

**Routes:** `/` Home, `/search` Search, `/property/:id` PropertyDetail, `/compare` Compare, `/shortlist` Shortlist, `*` NotFound. Invalid ids and empty lists show a friendly message.

---

## PART D: Phases (one per session)

| # | Files | Done when | Time |
|---|---|---|---|
| 0 | Setup commands above | Vite page opens | 20m |
| 1 | `vite.config.js`, `src/index.css`, `src/main.jsx`, `src/App.jsx` (router + inline placeholders); delete `src/App.css` | All routes show placeholders | 20m |
| 2 | `data/properties.json` | Valid, 42 items | 30m |
| 3 | `lib/format.js`, `lib/filters.js`, `lib/AppContext.jsx`, `main.jsx` | App runs, no errors | 40m |
| 4 | `Navbar`, `Footer`, `PropertyCard`, `CompareBar`, `App.jsx` | Layout shows on all routes | 45m |
| 5 | `SearchBar`, `Home`, `App.jsx` | Search opens correct URL | 40m |
| 6 | `FilterPanel`, `Search`, `App.jsx` | Filters and sort work | 55m |
| 7 | `ContactModal`, `PropertyDetail`, `App.jsx` | Detail and form work | 40m |
| 8 | `Compare`, `Shortlist`, `NotFound`, `App.jsx` | Compare and save survive refresh | 40m |
| 9 | Bug fixes, mobile check, `README.md` (max 4 files) | Full flow + `npm run build` pass | 30m |

Git and deployment come **after** Phase 9, only when the owner asks.

---

## PART E: Rules for the AI (follow strictly)

1. Do **only one phase** per session: the one named in the transfer prompt. Never start the next.
2. Maximum files: those listed for the phase (about 4-5 small or 2-3 big).
3. Minimal text. No theory or story. Only files, paths, commands, test steps.
4. Give **complete files** as downloads, never partial snippets. State each file's full path and whether it is new or a replacement.
5. If a needed file was not attached, **ask for it**. Never guess its contents.
6. Follow Part C contracts. If a change is unavoidable, record it under "Changes to brief".
7. No git commands. No new libraries.
8. The app must run after every phase.
9. Reply order: files → path table → commands → quick test (max 5 checks) → transfer prompt.
10. If a test fails, fix it in the same session before moving on, then reissue the transfer prompt.

**Session transfer prompt template** (output in one code block at the end of every session)
```
SESSION TRANSFER: NestFinder
Completed: Phase <n> - <name>
Done so far: <all finished phases, one line>
Files created/changed this session: <path - one-line purpose/exports>
Changes to brief (carry all forward): <none | list>
Known issues: <none | list>
NEXT: Phase <n+1> - <name>
Build: <paths>
Done when: <check>
Attach: docs/PROJECT_BRIEF.md, <exact paths of existing files needed>
Instruction: Follow Part E of the brief. Do only Phase <n+1>.
```

---

## PART F: Frontend upgrade (Phases 10-17)

Part F **overrides the look in Part B** (white, system font, basic cards). Part C contracts, routes, data shape and Part E rules are unchanged. Functionality must not regress. `README.md` is the official record of the current project: **do not edit it** in Phases 10-17.

**Look: "warm premium real estate"**
- **Colors:** brand teal `#0f766e` stays. Add deep teal-black `#0b1f1d` (dark sections), warm cream `#faf7f2` (page background), soft amber `#f59e0b` (highlights, price tags). Define as `@theme` tokens in `index.css`.
- **Type:** Fraunces (serif) for headlines and prices, Manrope for body. Loaded with a Google Fonts `<link>` in `index.html` (not an npm library). System font stays as fallback.
- **Shape and depth:** rounded 16-24px cards, soft layered shadows, frosted-glass panels, hover lift and image zoom.
- **Motion:** fade-up on scroll, heart pop on Save, slide-up compare bar, shimmer skeleton while photos load. All wrapped in `prefers-reduced-motion`. CSS only, no animation library.
- **Icons:** small inline SVG in one file `src/components/Icons.jsx` (named exports). No icon library.
- **No dark mode** in this round.

**Page targets**
- **Navbar:** sticky, translucent with blur on scroll; Buy/Rent as pills; Shortlist heart with count badge; clean mobile menu.
- **Home:** full-width hero photo with dark gradient and large serif headline; floating glass search card; stats strip (listings, cities, localities computed from data); "Explore by city" photo tiles; locality chips; featured properties (6); 3-step "How it works"; dark call-to-action band.
- **PropertyCard:** big image with gradient, floating price tag, For Rent / For Sale and "New" (posted within 14 days of the newest listing) badges, heart Save over image, spec icons (bed, area, furnishing), hover lift, shimmer skeleton, gray fallback kept.
- **Search:** compact search bar, pill-style filters with removable active-filter chips, sticky sort, mobile bottom-sheet filters, illustrated empty state.
- **PropertyDetail:** large image plus thumbnail grid, fullscreen lightbox (arrow keys, Esc), sticky price and contact card on desktop, icon spec grid, amenity icons, similar properties row (same city and type, max 3), polished Contact modal with animated success.
- **Compare:** property cards in header, best value highlighted per row (lowest price, largest area, lowest price/sqft), sticky label column, scrolls sideways on mobile.
- **CompareBar:** floating pill with thumbnails, "n of 3 selected", Compare, Clear.
- **Shortlist, NotFound:** friendly illustrated empty states.
- **Footer:** dark, multi-column (logo, quick links, demo disclaimer).

**Phases (one per session, same Part E rules; "Done when" must pass and the app must run)**

| # | Name | Files | Done when | Time |
|---|---|---|---|---|
| 10 | Image fix and head setup | `index.html` (fonts link, title "NestFinder", meta description); commands: `.jpg` to `.jpeg` in `properties.json`, delete unused `src/assets/*` | All 42 listings show a photo on cards and detail; no 404 for `/img/*` | 20m |
| 11 | Design foundation | `src/index.css`, `Navbar`, `Footer`, `App.jsx` | New palette, fonts, sticky navbar and dark footer on all routes | 40m |
| 12 | Cards and shared UI | `src/components/Icons.jsx` (new), `PropertyCard`, `CompareBar` | Rich cards, heart Save, floating compare pill, skeleton | 45m |
| 13 | Home page | `Home`, `SearchBar` | Hero, glass search card, stats, city tiles, how it works, CTA | 50m |
| 14 | Search page | `Search`, `FilterPanel` | Filter chips, bottom-sheet filters on mobile, empty state, filters and sort still work | 50m |
| 15 | Property detail | `PropertyDetail`, `ContactModal`, `src/components/Lightbox.jsx` (new) | Gallery and lightbox, sticky card, similar row, modal works | 55m |
| 16 | Compare, Shortlist, 404 | `Compare`, `Shortlist`, `NotFound` | Best values highlighted; compare and save survive refresh | 40m |
| 17 | Polish and QA | Any files needed (max 5): motion, focus styles, mobile fixes | `npm run build` and `npm run lint` pass; full flow works at 375px width | 40m |

New files in Part F are allowed only where listed above. Any other change goes under "Changes to brief".

---

## Changes to brief
- Image format is now `.jpeg` (`home1.jpeg` to `home8.jpeg`); all earlier `.jpg` mentions updated.
- Part F added (Phases 10-17). It overrides the visual look in Part B. A Google Fonts `<link>` is allowed; no new npm libraries.
- `README.md` is not part of any Part F phase.
