/**
 * Chai & Chill — Shared UI, Navigation, Demo Cart & Table Booking
 */
(function () {
  "use strict";

  const STORAGE_CART_KEY = "chai_chill_demo_cart_v1";
  const STORAGE_BOOKINGS_KEY = "chai_chill_demo_bookings_v1";
  const STORAGE_ORDERS_KEY = "chai_chill_demo_orders_v1";

  const NAV_ITEMS = [
    { href: "index.html", label: "Home" },
    { href: "menu.html", label: "Menu" },
    { href: "about.html", label: "About" },
    { href: "study-work.html", label: "Study & Work" },
    { href: "offers.html", label: "Offers" },
    { href: "events.html", label: "Events" },
    { href: "contact.html", label: "Contact" }
  ];

  function getCurrentPage() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore storage quota errors in private browsing
    }
  }

  function formatRupees(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    let toast = document.getElementById("cc-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "cc-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const current = getCurrentPage();
    const data = window.CHAI_CHILL_DATA || {};
    const demoNotice =
      (data.brand && data.brand.demoNotice) ||
      "Demo Preview: Prices and bookings are sample placeholders.";

    const navHtml = NAV_ITEMS.map((item) => {
      const isActive = current === item.href ? ' aria-current="page"' : "";
      return `<li><a href="${item.href}"${isActive}>${item.label}</a></li>`;
    }).join("");

    mount.innerHTML = `
      <div class="demo-strip">
        <strong>Preview Build:</strong> ${escapeHtml(demoNotice)}
      </div>
      <div class="container nav-bar">
        <a href="index.html" class="brand-link" aria-label="Chai and Chill Home">
          <img src="images/logo.svg" alt="Chai & Chill" class="brand-logo" width="180" height="48">
        </a>
        <nav aria-label="Primary navigation">
          <ul class="nav-links" id="primary-nav-links">
            ${navHtml}
          </ul>
        </nav>
        <div class="nav-actions">
          <button type="button" class="btn btn-outline btn-sm btn-book-nav" data-open-booking>Book a Table</button>
          <button type="button" class="btn btn-primary btn-sm cart-pill" data-open-cart aria-label="Open demo order cart">
            Order Now <span class="cart-count" id="nav-cart-count">0</span>
          </button>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="primary-nav-links">
            Menu ☰
          </button>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const navList = document.getElementById("primary-nav-links");
    if (toggleBtn && navList) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = navList.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const loc = (window.CHAI_CHILL_DATA && window.CHAI_CHILL_DATA.brand.location) || {};

    mount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h3>Chai &amp; Chill</h3>
            <p style="color: rgba(247,243,236,0.78);">
              Good Chai. Great Ideas. Better Breaks. A warm study- and work-friendly café in HSR Layout, Bengaluru.
            </p>
            <p style="font-size: 0.84rem; color: rgba(247,243,236,0.68);">
              <strong>Demo Notice:</strong> Online ordering, loyalty stamps, and table booking are interactive first-version demonstrations.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="menu.html">Digital Menu</a></li>
              <li><a href="study-work.html">Study &amp; Work</a></li>
              <li><a href="offers.html">Student Offers</a></li>
              <li><a href="events.html">Community Events</a></li>
            </ul>
          </div>
          <div>
            <h4>Café &amp; Info</h4>
            <ul class="footer-links">
              <li><a href="about.html">Our Story</a></li>
              <li><a href="contact.html">Contact &amp; Map</a></li>
              <li><a href="#book-table" data-open-booking>Book a Table (Demo)</a></li>
              <li><a href="admin-demo.html">Staff Prototype (Non-Public Demo)</a></li>
            </ul>
          </div>
          <div>
            <h4>Visit Us</h4>
            <p style="font-size: 0.9rem; color: rgba(247,243,236,0.82); margin-bottom: 0.5rem;">
              ${escapeHtml(loc.addressLine1 || "HSR Layout")}<br>
              ${escapeHtml(loc.addressLine2 || "Beside Quad School of Technology, Bengaluru")}
            </p>
            <p style="font-size: 0.88rem; color: rgba(247,243,236,0.75); margin-bottom: 0.35rem;">
              ${escapeHtml(loc.hours || "Daily: 8:00 AM – 11:00 PM")}
            </p>
            <p style="font-size: 0.86rem; color: rgba(247,243,236,0.72);">
              ${escapeHtml(loc.phone || "")}<br>
              ${escapeHtml(loc.email || "")}
            </p>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Chai &amp; Chill — HSR Layout, Bengaluru.</span>
          <span>Built with HTML, CSS &amp; JavaScript • <a href="admin-demo.html" style="text-decoration: underline;">Demo Prototype</a></span>
        </div>
      </div>
    `;
  }

  function ensureOverlays() {
    if (!document.getElementById("cart-drawer-backdrop")) {
      const cartWrap = document.createElement("div");
      cartWrap.id = "cart-drawer-backdrop";
      cartWrap.className = "drawer-backdrop";
      cartWrap.setAttribute("aria-hidden", "true");
      cartWrap.innerHTML = `
        <aside class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
          <div class="drawer-header">
            <div>
              <h3 id="cart-drawer-title" style="margin-bottom:0;">Your Order <span class="badge badge-demo">Demo</span></h3>
            </div>
            <button type="button" class="icon-close-btn" data-close-cart aria-label="Close order drawer">✕</button>
          </div>
          <div class="drawer-body">
            <div class="callout" style="margin-top:0;">
              <strong>Demo Order Flow:</strong> This builds a sample order summary in your browser. No payment or real kitchen ticket is submitted yet.
            </div>
            <div id="cart-items-list"></div>
            <div style="margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border-soft); display:grid; gap:0.5rem;">
              <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.88rem; cursor:pointer;">
                <input type="radio" name="promo-preview" value="none" checked>
                No discount applied
              </label>
              <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.88rem; cursor:pointer;">
                <input type="radio" name="promo-preview" value="STUDY15" id="student-discount-toggle">
                15% Student ID discount preview (STUDY15)
              </label>
              <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.88rem; cursor:pointer;">
                <input type="radio" name="promo-preview" value="FEST20" id="festival-discount-toggle">
                20% Festival / Event Special preview (FEST20)
              </label>
            </div>
            <div id="cart-demo-confirmation" class="form-status" role="status"></div>
          </div>
          <div class="drawer-footer">
            <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem; font-size:0.9rem;">
              <span>Subtotal</span>
              <strong id="cart-subtotal">₹0</strong>
            </div>
            <div id="cart-discount-row" style="display:none; justify-content:space-between; margin-bottom:0.35rem; font-size:0.88rem; color: var(--brand-sage);">
              <span id="cart-discount-label">Promo Preview</span>
              <span id="cart-discount-amount">-₹0</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:1rem; font-size:1.08rem;">
              <strong>Estimated Total</strong>
              <strong id="cart-total">₹0</strong>
            </div>
            <div style="display:flex; gap:0.6rem;">
              <button type="button" class="btn btn-outline btn-sm" id="clear-cart-btn">Clear</button>
              <button type="button" class="btn btn-primary" style="flex:1;" id="submit-demo-order-btn">Preview Demo Order</button>
            </div>
          </div>
        </aside>
      `;
      document.body.appendChild(cartWrap);
    }

    if (!document.getElementById("booking-modal-backdrop")) {
      const modalWrap = document.createElement("div");
      modalWrap.id = "booking-modal-backdrop";
      modalWrap.className = "modal-backdrop";
      modalWrap.setAttribute("aria-hidden", "true");
      const today = new Date().toISOString().split("T")[0];
      modalWrap.innerHTML = `
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
          <div class="modal-header">
            <h3 id="booking-modal-title" style="margin-bottom:0;">Book a Table <span class="badge badge-demo">Demo</span></h3>
            <button type="button" class="icon-close-btn" data-close-booking aria-label="Close table booking modal">✕</button>
          </div>
          <div class="modal-body">
            <div class="callout" style="margin-top:0;">
              <strong>Demonstration Only:</strong> Seating availability is not connected to a live reservation system yet.
            </div>
            <form id="modal-booking-form" novalidate>
              <div class="form-grid">
                <div class="form-group">
                  <label for="mb-name">Full Name</label>
                  <input id="mb-name" class="form-control" type="text" required placeholder="e.g. Aarav Sharma">
                  <span class="form-error"></span>
                </div>
                <div class="form-group">
                  <label for="mb-phone">Phone / Email</label>
                  <input id="mb-phone" class="form-control" type="text" required placeholder="e.g. +91 98XXX XXXXX">
                  <span class="form-error"></span>
                </div>
                <div class="form-group">
                  <label for="mb-date">Preferred Date</label>
                  <input id="mb-date" class="form-control" type="date" min="${today}" value="${today}" required>
                  <span class="form-error"></span>
                </div>
                <div class="form-group">
                  <label for="mb-time">Time Slot</label>
                  <select id="mb-time" class="form-control" required>
                    <option value="">Select time</option>
                    <option>09:30 AM</option>
                    <option>11:30 AM</option>
                    <option>02:00 PM</option>
                    <option>05:00 PM</option>
                    <option>07:30 PM</option>
                  </select>
                  <span class="form-error"></span>
                </div>
                <div class="form-group">
                  <label for="mb-guests">Guests</label>
                  <select id="mb-guests" class="form-control">
                    <option value="1">1 (Solo Study)</option>
                    <option value="2" selected>2 Guests</option>
                    <option value="4">3–4 Guests (Group Table)</option>
                    <option value="6">5–6 Guests (Team Meetup)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="mb-zone">Seating Preference</label>
                  <select id="mb-zone" class="form-control">
                    <option>Quiet Study &amp; Power Zone</option>
                    <option>Group Collaboration Table</option>
                    <option>Window / Casual Lounge</option>
                  </select>
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;">Submit Demo Booking Request</button>
              <div id="mb-status" class="form-status" role="status"></div>
            </form>
          </div>
        </div>
      `;
      document.body.appendChild(modalWrap);
    }
  }

  function getCart() {
    return loadJSON(STORAGE_CART_KEY, []);
  }

  function setCart(items) {
    saveJSON(STORAGE_CART_KEY, items);
    updateCartUI();
  }

  function addToCart(itemId) {
    const menu = (window.CHAI_CHILL_DATA && window.CHAI_CHILL_DATA.menu) || [];
    const product = menu.find((m) => m.id === itemId);
    if (!product) return;

    const cart = getCart();
    const existing = cart.find((c) => c.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
    setCart(cart);
    showToast(`Added "${product.name}" to demo order`);
  }

  function changeQty(itemId, delta) {
    const cart = getCart()
      .map((item) => (item.id === itemId ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    setCart(cart);
  }

  function updateCartUI() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const navCount = document.getElementById("nav-cart-count");
    if (navCount) navCount.textContent = String(totalCount);

    const listEl = document.getElementById("cart-items-list");
    const subtotalEl = document.getElementById("cart-subtotal");
    const discountRow = document.getElementById("cart-discount-row");
    const discountAmtEl = document.getElementById("cart-discount-amount");
    const totalEl = document.getElementById("cart-total");

    if (!listEl || !subtotalEl || !totalEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = `<p style="padding: 1.5rem 0; text-align:center;">Your demo cart is empty. Add chai, coffee, or snacks from the menu.</p>`;
    } else {
      listEl.innerHTML = cart
        .map(
          (item) => `
          <div class="cart-item">
            <div>
              <strong style="color: var(--brand-brown); display:block;">${escapeHtml(item.name)}</strong>
              <span style="font-size:0.84rem; color: var(--text-muted);">${formatRupees(item.price)} × ${item.qty}</span>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span style="min-width:18px; text-align:center; font-weight:600;">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>`
        )
        .join("");
    }

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const selectedPromo = document.querySelector('input[name="promo-preview"]:checked');
    const promoCode = selectedPromo ? selectedPromo.value : "none";
    const rate = promoCode === "FEST20" ? 0.20 : promoCode === "STUDY15" ? 0.15 : 0;
    const hasDiscount = subtotal > 0 && rate > 0;
    const discount = hasDiscount ? Math.round(subtotal * rate) : 0;
    const finalTotal = Math.max(0, subtotal - discount);

    subtotalEl.textContent = formatRupees(subtotal);
    const discountLabelEl = document.getElementById("cart-discount-label");
    if (discountRow && discountAmtEl) {
      discountRow.style.display = hasDiscount ? "flex" : "none";
      if (discountLabelEl) {
        discountLabelEl.textContent =
          promoCode === "FEST20" ? "Festival / Event (20%)" : "Student Pass (15%)";
      }
      discountAmtEl.textContent = "-" + formatRupees(discount);
    }
    totalEl.textContent = formatRupees(finalTotal);
  }

  function openCart() {
    const el = document.getElementById("cart-drawer-backdrop");
    if (!el) return;
    updateCartUI();
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    const el = document.getElementById("cart-drawer-backdrop");
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }

  function openBookingModal() {
    const el = document.getElementById("booking-modal-backdrop");
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }

  function closeBookingModal() {
    const el = document.getElementById("booking-modal-backdrop");
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }

  function validateField(input) {
    const group = input.closest(".form-group");
    const errEl = group ? group.querySelector(".form-error") : null;
    const val = input.value.trim();
    let msg = "";

    if (input.hasAttribute("required") && !val) {
      msg = "This field is required.";
    } else if (input.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      msg = "Please enter a valid email address.";
    }
    if (errEl) errEl.textContent = msg;
    return !msg;
  }

  function attachGlobalListeners() {
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-cart]")) {
        e.preventDefault();
        openCart();
        return;
      }
      if (e.target.closest("[data-close-cart]") || e.target.id === "cart-drawer-backdrop") {
        closeCart();
        return;
      }
      if (e.target.closest("[data-open-booking]")) {
        e.preventDefault();
        openBookingModal();
        return;
      }
      if (e.target.closest("[data-close-booking]") || e.target.id === "booking-modal-backdrop") {
        closeBookingModal();
        return;
      }
      const addBtn = e.target.closest("[data-add-to-cart]");
      if (addBtn) {
        addToCart(addBtn.getAttribute("data-add-to-cart"));
        return;
      }
      const qtyBtn = e.target.closest("[data-qty-id]");
      if (qtyBtn) {
        changeQty(
          qtyBtn.getAttribute("data-qty-id"),
          Number(qtyBtn.getAttribute("data-delta") || 0)
        );
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCart();
        closeBookingModal();
      }
    });

    document.querySelectorAll('input[name="promo-preview"]').forEach((radio) => {
      radio.addEventListener("change", updateCartUI);
    });

    const clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        setCart([]);
        const status = document.getElementById("cart-demo-confirmation");
        if (status) status.classList.remove("visible");
      });
    }

    const submitOrderBtn = document.getElementById("submit-demo-order-btn");
    if (submitOrderBtn) {
      submitOrderBtn.addEventListener("click", () => {
        const cart = getCart();
        const status = document.getElementById("cart-demo-confirmation");
        if (!status) return;
        if (cart.length === 0) {
          status.textContent = "Please add at least one item before previewing a demo order.";
          status.classList.add("visible");
          return;
        }
        const total = document.getElementById("cart-total").textContent;
        const orders = loadJSON(STORAGE_ORDERS_KEY, []);
        orders.unshift({
          id: "DEMO-" + Math.floor(1000 + Math.random() * 9000),
          items: cart,
          total,
          createdAt: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
        });
        saveJSON(STORAGE_ORDERS_KEY, orders.slice(0, 10));
        status.innerHTML = `<strong>Demo Order Summary Recorded (${escapeHtml(orders[0].id)}):</strong> ${cart.reduce((s, i) => s + i.qty, 0)} item(s), ${escapeHtml(total)}. <em>Note: This is a browser demo only—no live café order was placed.</em>`;
        status.classList.add("visible");
      });
    }

    const bookingForm = document.getElementById("modal-booking-form");
    if (bookingForm) {
      bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fields = Array.from(bookingForm.querySelectorAll("[required]"));
        const allValid = fields.every(validateField);
        if (!allValid) return;

        const name = document.getElementById("mb-name").value.trim();
        const date = document.getElementById("mb-date").value;
        const time = document.getElementById("mb-time").value;
        const guests = document.getElementById("mb-guests").value;
        const zone = document.getElementById("mb-zone").value;

        const bookings = loadJSON(STORAGE_BOOKINGS_KEY, []);
        bookings.unshift({ name, date, time, guests, zone, status: "Demo Preview" });
        saveJSON(STORAGE_BOOKINGS_KEY, bookings.slice(0, 10));

        const status = document.getElementById("mb-status");
        if (status) {
          status.innerHTML = `<strong>Demo Booking Preview Saved:</strong> ${escapeHtml(name)} • ${escapeHtml(date)} at ${escapeHtml(time)} (${escapeHtml(guests)} guest(s), ${escapeHtml(zone)}). <em>Not confirmed with live backend.</em>`;
          status.classList.add("visible");
        }
        bookingForm.reset();
      });
    }
  }

  window.ChaiChillApp = {
    addToCart,
    formatRupees,
    escapeHtml,
    showToast,
    validateField,
    loadDemoOrders: () => loadJSON(STORAGE_ORDERS_KEY, []),
    loadDemoBookings: () => loadJSON(STORAGE_BOOKINGS_KEY, [])
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    ensureOverlays();
    attachGlobalListeners();
    updateCartUI();
  });
})();
