# Debug & Build Tracker — Chai & Chill

Structured engineering log to trace every file, feature, verification check, and bug fix for fast debugging.

## Environment & Repository
- **Workspace Path:** `/Applications/College_Hack/Chai & Chill`
- **GitHub Remote:** `https://github.com/Rahul-729/Chai-Chill.git` (`main`)
- **Tech Stack:** Static HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Location Context:** Bangalore, HSR Layout, beside Quad School of Technology

---

## v0.1.0 — 2026-12-17 16:18 IST
- **Status:** Baseline initialized
- **Files Present:**
  - `chai_and_chill_project_blueprint.md` (source blueprint)
  - `.gitignore`
  - `VERSION`
  - `CHANGELOG.md`
  - `DEBUG_LOG.md`
- **Checks:**
  - Git initialized on branch `main`; remote `origin` configured.
- **Open Notes:**
  - Menu items, prices, and contact phone/email use realistic sample data until final café pricing is supplied; centralized in `js/data.js` (to be created in v0.2.0+).

---

## v0.2.0 — 2026-12-17 20:18 IST
- **Status:** Full website & visual assets built and verified
- **Files Added / Touched:**
  - Pages (8): `index.html`, `menu.html`, `about.html`, `study-work.html`, `offers.html`, `events.html`, `contact.html`, `admin-demo.html`
  - Stylesheets (1): `css/style.css`
  - Scripts (3): `js/data.js`, `js/script.js`, `js/menu.js`
  - Images (8): `images/logo.svg`, `images/favicon.svg`, `images/hero-cafe.jpg`, `images/chai-collection.jpg`, `images/coffee-drinks.jpg`, `images/snacks-food.jpg`, `images/desserts-chill.jpg`, `images/study-work-interior.jpg`
  - Docs & Release Tracking: `README.md`, `VERSION`, `CHANGELOG.md`, `DEBUG_LOG.md`
- **Automated Verification Checks:**
  - **HTML Local References:** 48 local `<a href>`, `<img src>`, `<link href>`, `<script src>` references verified on disk across all 8 HTML files (0 missing; 25 external/anchor/mailto refs skipped).
  - **JS & CSS Asset References:** 14 image paths in `js/data.js` verified on disk (0 missing); all 8 files in `images/` actively referenced (0 unused assets).
  - **HTML Structure Audit:** Verified `<title>`, `<meta name="viewport">`, `<header id="site-header">`, `<main>`, `<footer id="site-footer">`, non-empty `alt` attributes on all `<img>` tags, and zero duplicate element IDs across all 8 pages.
  - **CSS Sanity Check:** `css/style.css` brace balance verified (`131` `{` vs `131` `}`); 0 missing `url()` assets.
  - **JavaScript Syntax (`node --check`):** Passed with exit code `0` for `js/data.js`, `js/menu.js`, `js/script.js`, and all inline `<script>` blocks in `study-work.html`, `offers.html`, `events.html`, `contact.html`, and `admin-demo.html`.
- **Debugging / Implementation Notes:**
  - Demo cart, table booking, and staff prototype views persist to `localStorage` (`chai_chill_demo_*` keys) with explicit preview disclaimers; no live backend or payment gateway is attached.
  - Sample ₹ menu pricing and outlet contact placeholders remain isolated in `js/data.js` for single-file updates when final café pricing is provided.

---

## v0.3.0 — 2026-12-18 09:53 IST
- **Status:** Location, Wi-Fi study area, festival/event promo drawer, and menu refinements verified
- **Files Touched (13 total including release tracking):**
  - Pages (6): `index.html`, `about.html`, `contact.html`, `study-work.html`, `offers.html`, `events.html`
  - Scripts (3): `js/data.js`, `js/menu.js`, `js/script.js`
  - Docs & Release Tracking (4): `README.md`, `VERSION`, `CHANGELOG.md`, `DEBUG_LOG.md`
- **Automated Verification Checks:**
  - **HTML Local References:** 48 local `<a href>`, `<img src>`, `<link href>`, `<script src>` references verified on disk across all 8 HTML files (0 missing; 25 external/anchor/mailto refs skipped).
  - **JS & Asset References:** 14 image paths in `js/data.js` verified on disk (0 missing); all 8 files in `images/` actively referenced (0 unused assets).
  - **Data Integrity Audit (`js/data.js`):** Evaluated `window.CHAI_CHILL_DATA` cleanly via Node VM (`14` menu items, `4` facilities, `4` offers, `3` events; 0 duplicate IDs).
  - **HTML Structure Audit:** Verified `<title>`, `<meta name="viewport">`, `<header id="site-header">`, `<main>`, `<footer id="site-footer">`, non-empty `alt` attributes on all `<img>` tags, and 0 duplicate element IDs across all 8 HTML pages.
  - **CSS Sanity Check:** `css/style.css` brace balance verified (`131` `{` vs `131` `}`); 0 missing `url()` assets.
  - **JavaScript Syntax (`node --check`):** Passed with exit code `0` for `js/data.js`, `js/menu.js`, `js/script.js`, and all 5 inline `<script>` blocks across `study-work.html`, `offers.html`, `events.html`, `contact.html`, and `admin-demo.html`.
- **Debugging / Implementation Notes:**
  - Replaced single `#student-discount-toggle` checkbox with `input[name="promo-preview"]` radio group (`none`, `STUDY15` 15%, `FEST20` 20%) and `#cart-discount-label` in `js/script.js`; verified `updateCartUI()` and `attachGlobalListeners()` match DOM element IDs and names with no orphaned references.
  - Updated outlet contact display (`+91 80 4123 7890`, `hello@chaiandchill.in`) and Google Maps query (`HSR+Layout+Sector+1+Quad+School+of+Technology+Bangalore`) consistently across `contact.html` and `js/data.js`.
