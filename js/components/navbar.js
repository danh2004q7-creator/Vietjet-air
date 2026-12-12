(function (VNA) {
  function renderNavbar(activePage) {
    var headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    var links = [
      { key: "home", label: "Trang chủ", href: "index.html" },
      { key: "flights", label: "Chuyến bay", href: "flights.html" },
      { key: "tours", label: "Tour du lịch", href: "tours.html" }
    ];

    var navHtml = links
      .map(function (link) {
        var activeCls = activePage === link.key ? " is-active" : "";
        return (
          '<a class="nav-link' +
          activeCls +
          '" href="' +
          link.href +
          '">' +
          link.label +
          "</a>"
        );
      })
      .join("");

    headerEl.className = "site-header";
    headerEl.innerHTML =
      '<div class="container navbar">' +
      '  <a href="index.html" class="brand-logo" aria-label="Trang chủ Vietnam Airlines">' +
      '    <span class="brand-logo__icon" aria-hidden="true">' +
      '      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>' +
      "      </svg>" +
      "    </span>" +
      "    <span>Vietnam Airlines</span>" +
      "  </a>" +
      '  <nav class="nav-links" id="main-nav-links" aria-label="Điều hướng chính">' +
      navHtml +
      "  </nav>" +
      '  <div class="nav-actions">' +
      '    <a href="cart.html" class="cart-btn" aria-label="Xem giỏ hàng">' +
      '      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>' +
      '        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>' +
      "      </svg>" +
      '      <span class="cart-btn__label">Giỏ hàng</span>' +
      '      <span class="cart-badge" id="nav-cart-badge">0</span>' +
      "    </a>" +
      '    <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Mở menu" aria-expanded="false">' +
      '      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '        <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>' +
      "      </svg>" +
      "    </button>" +
      "  </div>" +
      "</div>";

    updateCartBadge();

    var menuBtn = document.getElementById("mobile-menu-toggle");
    var navList = document.getElementById("main-nav-links");
    if (menuBtn && navList) {
      menuBtn.addEventListener("click", function () {
        var opened = navList.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", opened ? "true" : "false");
      });
    }

    window.addEventListener("vna:cart-updated", updateCartBadge);
  }

  function updateCartBadge() {
    var badge = document.getElementById("nav-cart-badge");
    if (!badge || !VNA.cart) return;
    badge.textContent = String(VNA.cart.getTotalCount());
  }

  VNA.components = VNA.components || {};
  VNA.components.renderNavbar = renderNavbar;
  VNA.components.updateCartBadge = updateCartBadge;
})(window.VNA = window.VNA || {});
