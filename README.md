# Chai & Chill — HSR Layout, Bengaluru

Modern, warm, student- and work-friendly café website built with HTML5, CSS3, and Vanilla JavaScript following [`chai_and_chill_project_blueprint.md`](chai_and_chill_project_blueprint.md).

- **Location:** 27th Main Road, Sector 1, HSR Layout (Beside Quad School of Technology), Bengaluru
- **Repository:** `https://github.com/Rahul-729/Chai-Chill.git`

## Folder Structure

```text
Chai & Chill/
├── index.html          # Home page (hero, popular items, study/work spotlight)
├── menu.html           # Filterable & searchable digital menu (₹ sample prices)
├── about.html          # Story, values, HSR Layout roots
├── study-work.html     # Wi-Fi, power points, quiet zone & group table policies
├── offers.html         # Student discounts (STUDY15), combos, loyalty concept
├── events.html         # Community events & demo RSVP form
├── contact.html        # Address, hours, embedded map & enquiry form
├── admin-demo.html     # Non-public staff prototype reading localStorage demos
├── css/
│   └── style.css       # Design tokens, responsive layout, modals & drawers
├── js/
│   ├── data.js         # Single source of truth for outlet info, menu, ₹ prices, offers, events
│   ├── script.js       # Shared header/footer, demo cart drawer, booking modal, validation
│   └── menu.js         # Menu category filters, live search, featured grid
├── images/             # Custom SVG logo/favicon + editorial café photography
├── VERSION             # Semantic version tracker
├── CHANGELOG.md        # Human-readable release history
└── DEBUG_LOG.md        # Engineering & verification trace for debugging
```

## Updating Real Menu Items & Prices

When final outlet pricing is ready, edit `window.CHAI_CHILL_DATA.menu` (and `brand.location`) in [`js/data.js`](js/data.js). All pages update automatically without editing HTML.

## Version & Debug Tracking

Every milestone is tracked in `VERSION`, `CHANGELOG.md`, and `DEBUG_LOG.md`, and committed/tagged in Git (`v0.1.0`, `v0.2.0`, etc.).
