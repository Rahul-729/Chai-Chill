/**
 * Chai & Chill — Menu Filtering, Search & Featured Cards
 */
(function () {
  "use strict";

  function buildMenuCard(item) {
    const { formatRupees, escapeHtml } = window.ChaiChillApp;
    const badgeHtml = item.bestseller
      ? `<span class="badge badge-bestseller">Bestseller</span>`
      : `<span class="badge badge-sage">${escapeHtml(item.category)}</span>`;

    return `
      <article class="card">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="card-img" loading="lazy">
        <div class="card-body">
          <div class="card-meta">
            ${item.veg ? '<span class="badge badge-veg">● Pure Veg</span>' : ""}
            ${badgeHtml}
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p style="font-size:0.9rem;">${escapeHtml(item.description)}</p>
          <div class="card-footer-row">
            <span class="price-tag">${formatRupees(item.price)} <small style="font-weight:400; font-size:0.74rem; color:var(--text-muted);">sample</small></span>
            <button type="button" class="btn btn-primary btn-sm" data-add-to-cart="${escapeHtml(item.id)}">Add to Order</button>
          </div>
        </div>
      </article>
    `;
  }

  function initFeaturedMenu() {
    const grid = document.getElementById("featured-menu-grid");
    if (!grid || !window.CHAI_CHILL_DATA) return;
    const featured = window.CHAI_CHILL_DATA.menu.filter((item) => item.featured).slice(0, 4);
    grid.innerHTML = featured.map(buildMenuCard).join("");
  }

  function initFullMenuPage() {
    const grid = document.getElementById("menu-grid");
    const pillsWrap = document.getElementById("menu-category-pills");
    const searchInput = document.getElementById("menu-search");
    const emptyEl = document.getElementById("menu-empty-state");
    if (!grid || !pillsWrap || !window.CHAI_CHILL_DATA) return;

    let activeCategory = "All";
    let query = "";

    const categories = window.CHAI_CHILL_DATA.categories;
    pillsWrap.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn${cat === "All" ? " active" : ""}" data-category="${window.ChaiChillApp.escapeHtml(cat)}">${window.ChaiChillApp.escapeHtml(cat)}</button>`
      )
      .join("");

    function renderList() {
      const items = window.CHAI_CHILL_DATA.menu.filter((item) => {
        const catMatch = activeCategory === "All" || item.category === activeCategory;
        const textMatch =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query);
        return catMatch && textMatch;
      });

      grid.innerHTML = items.map(buildMenuCard).join("");
      if (emptyEl) {
        emptyEl.style.display = items.length === 0 ? "block" : "none";
      }
    }

    pillsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-category");
      pillsWrap.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderList();
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        query = e.target.value.trim().toLowerCase();
        renderList();
      });
    }

    renderList();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFeaturedMenu();
    initFullMenuPage();
  });
})();
