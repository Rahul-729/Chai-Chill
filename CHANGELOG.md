# Changelog — Chai & Chill

All notable changes, assets, pages, and fixes for the **Chai & Chill** (HSR Layout, Bangalore) website are tracked in this file.

## [0.3.0] - 2026-12-18
### Added
- Added `FEST20` (Festival & Event Special — 20% Off) offer in `js/data.js` and integrated a 3-way promo selector (`none`, `STUDY15` 15%, `FEST20` 20%) with dynamic `#cart-discount-label` updates in the Order Drawer (`js/script.js`).
- Added `Peri-Peri Café Fries` (`peri-peri-fries`, ₹110) to the `Snacks` category in `js/data.js` (14 menu items total).

### Changed
- Refined outlet location positioning across `README.md`, `index.html`, `about.html`, `contact.html`, `study-work.html`, `offers.html`, `js/data.js`, and `js/script.js` from "Near" to **Beside Quad School of Technology** (including updated `mapQuery`).
- Emphasized the free **Dedicated Wi-Fi Study Area** across `index.html`, `about.html`, `contact.html`, `study-work.html`, and `js/data.js`.
- Expanded `offers.html` and `events.html` messaging to highlight both 15% Student ID weekday discounts and 20% festival/event-night specials.
- Cleaned up placeholder labels (`Phone`/`Email` with `hello@chaiandchill.in` in `contact.html` and `js/data.js`, removed `(Sample)` event date tags in `js/data.js`, and removed `sample` price suffix in `js/menu.js`).

## [0.2.0] - 2026-12-17
### Added
- Built full multi-page static website for Chai & Chill (HSR Layout, Bengaluru): `index.html`, `menu.html`, `about.html`, `study-work.html`, `offers.html`, `events.html`, `contact.html`, and non-public `admin-demo.html`.
- Added shared design system and responsive layout styles in `css/style.css` (custom color tokens, typography, cards, nav/drawer, booking modal, and mobile responsiveness).
- Added centralized catalog and café metadata in `js/data.js`, shared navigation/cart/booking/validation logic in `js/script.js`, and menu filtering/live search in `js/menu.js`.
- Added custom SVG brand assets (`images/logo.svg`, `images/favicon.svg`) and editorial café photography (`hero-cafe.jpg`, `chai-collection.jpg`, `coffee-drinks.jpg`, `snacks-food.jpg`, `desserts-chill.jpg`, `study-work-interior.jpg`).
- Added project documentation in `README.md`.

### Changed
- Standardized interactive demo flows (`Order Now` drawer with `STUDY15` student discount preview, `Book a Table` modal, event RSVP, contact enquiry, and `admin-demo.html` localStorage viewer) with explicit non-live demo notices.

## [0.1.0] - 2026-12-17
### Added
- Initialized Git repository inside `/Applications/College_Hack/Chai & Chill` linked to `https://github.com/Rahul-729/Chai-Chill.git` (`main`).
- Added `.gitignore`, `VERSION` (`0.1.0`), `CHANGELOG.md`, and `DEBUG_LOG.md` tracking system.
- Preserved project specification in `chai_and_chill_project_blueprint.md`.
