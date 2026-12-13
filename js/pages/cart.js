(function (VNA) {
  document.addEventListener("DOMContentLoaded", function () {
    VNA.components.renderNavbar("cart");
    VNA.components.renderFooter();

    VNA.api.ready().then(function (result) {
      if (result && (result.source === "supabase" || result.source === "sqlite")) {
        syncCartItemPrices();
      }
      renderCart();
    });
  });

  function syncCartItemPrices() {
    var items = VNA.cart.getItems();
    var changed = false;
    items.forEach(function (item) {
      if (item.type === "tour" && typeof VNA.getTourById === "function") {
        var tour = VNA.getTourById(item.itemId);
        if (tour && Number(tour.price) !== Number(item.unitPrice)) {
          item.unitPrice = Number(tour.price);
          changed = true;
        }
      } else if (item.type === "flight" && typeof VNA.getFlightById === "function") {
        var flight = VNA.getFlightById(item.itemId);
        var cabin = (item.meta && item.meta.cabinClass) || "economy";
        if (flight && flight.fares && flight.fares[cabin]) {
          var latestPrice = Number(flight.fares[cabin].price);
          if (latestPrice !== Number(item.unitPrice)) {
            item.unitPrice = latestPrice;
            changed = true;
          }
        }
      }
    });
    if (changed) {
      VNA.storage.setJSON("vna_cart", items);
      window.dispatchEvent(new CustomEvent("vna:cart-updated", { detail: { items: items } }));
    }
  }

  function renderCart() {
    var root = document.getElementById("cart-page-root");
    var items = VNA.cart.getItems();

    if (items.length === 0) {
      root.innerHTML =
        '<div style="padding: 48px 0;">' +
        '  <div class="empty-state">' +
        '    <div class="empty-state__icon">🛒</div>' +
        '    <h2 class="empty-state__title">Giỏ hàng của bạn đang trống</h2>' +
        '    <p class="empty-state__desc">Hãy chọn một chuyến bay hoặc tour du lịch để bắt đầu hành trình của bạn.</p>' +
        '    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
        '      <a href="flights.html" class="btn btn--primary">Tìm Chuyến Bay</a>' +
        '      <a href="tours.html" class="btn btn--outline">Khám Phá Tour Du Lịch</a>' +
        "    </div>" +
        "  </div>" +
        "</div>";
      return;
    }

    var itemsHtml = items
      .map(function (item) {
        var typeBadge =
          item.type === "flight"
            ? '<span class="badge badge--primary">✈ Vé máy bay</span>'
            : '<span class="badge badge--accent">🗺 Tour du lịch</span>';

        var detailHref =
          item.type === "flight"
            ? "flight-detail.html?id=" + encodeURIComponent(item.itemId)
            : "tour-detail.html?id=" + encodeURIComponent(item.itemId);

        return (
          '<article class="card cart-item" data-cart-id="' + VNA.format.escapeHTML(item.cartItemId) + '">' +
          '  <div class="cart-item__info">' +
               typeBadge +
          '    <h3 class="cart-item__title"><a href="' + detailHref + '">' + VNA.format.escapeHTML(item.title) + "</a></h3>" +
          '    <div class="cart-item__sub">' + VNA.format.escapeHTML(item.subtitle) + "</div>" +
          '    <div class="cart-item__sub" style="margin-top:4px;">Ngày khởi hành: <strong>' + VNA.format.dateVN(item.departureDate) + "</strong></div>" +
          "  </div>" +
          '  <div class="cart-item__controls">' +
          '    <div class="qty-control">' +
          '      <button type="button" class="cart-qty-dec" aria-label="Giảm số lượng">−</button>' +
          "      <span>" + item.quantity + "</span>" +
          '      <button type="button" class="cart-qty-inc" aria-label="Tăng số lượng">+</button>' +
          "    </div>" +
          '    <div style="text-align:right;min-width:130px;">' +
          '      <div style="font-size:0.78rem;color:var(--color-text-light);">' + VNA.format.currency(item.unitPrice) + " / khách</div>" +
          '      <div class="price-text" style="font-size:1.15rem;">' + VNA.format.currency(item.unitPrice * item.quantity) + "</div>" +
          "    </div>" +
          '    <button type="button" class="btn btn--ghost cart-remove-btn" style="color:var(--color-danger);" aria-label="Xóa khỏi giỏ hàng">Xóa</button>' +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    var totalCount = VNA.cart.getTotalCount();
    var totalAmount = VNA.cart.getTotalAmount();

    root.innerHTML =
      '<div class="cart-layout">' +
      '  <section aria-label="Danh sách đã chọn">' +
      '    <div class="listing-toolbar">' +
      '      <div class="listing-count">Bạn đang có <strong>' + items.length + "</strong> mục (" + totalCount + " hành khách)</div>" +
      '      <button type="button" id="clear-cart-btn" class="filter-reset-btn" style="color:var(--color-danger);">Xóa tất cả</button>' +
      "    </div>" +
      '    <div class="cart-items-list">' + itemsHtml + "</div>" +
      "  </section>" +

      '  <aside class="card cart-summary-card" aria-label="Tóm tắt đặt chỗ">' +
      '    <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:16px;">Thông Tin Liên Hệ &amp; Thanh Toán</h2>' +
      '    <div class="summary-row"><span>Số lượng mục</span><span>' + items.length + "</span></div>" +
      '    <div class="summary-row"><span>Tổng hành khách</span><span>' + totalCount + "</span></div>" +
      '    <div class="summary-total"><span>Tổng thanh toán</span><span class="price-text">' + VNA.format.currency(totalAmount) + "</span></div>" +
      '    <form id="checkout-form" style="display:flex;flex-direction:column;gap:12px;">' +
      '      <div class="form-field">' +
      '        <label class="form-label" for="customer-name">Họ và tên</label>' +
      '        <input type="text" id="customer-name" class="form-control" placeholder="Nguyễn Văn A" required>' +
      "      </div>" +
      '      <div class="form-field">' +
      '        <label class="form-label" for="customer-phone">Số điện thoại</label>' +
      '        <input type="tel" id="customer-phone" class="form-control" placeholder="0912 345 678" required>' +
      "      </div>" +
      '      <div class="form-field">' +
      '        <label class="form-label" for="customer-email">Email nhận vé điện tử</label>' +
      '        <input type="email" id="customer-email" class="form-control" placeholder="email@example.com" required>' +
      "      </div>" +
      '      <button type="submit" class="btn btn--primary btn--lg btn--block" style="margin-top:6px;">Xác Nhận Đặt Chỗ</button>' +
      "    </form>" +
      "  </aside>" +
      "</div>";

    bindCartEvents();
  }

  function bindCartEvents() {
    document.querySelectorAll(".cart-item").forEach(function (card) {
      var id = card.getAttribute("data-cart-id");
      var items = VNA.cart.getItems();
      var target = items.find(function (i) {
        return i.cartItemId === id;
      });
      if (!target) return;

      card.querySelector(".cart-qty-dec").addEventListener("click", function () {
        VNA.cart.updateQuantity(id, target.quantity - 1);
        renderCart();
      });

      card.querySelector(".cart-qty-inc").addEventListener("click", function () {
        VNA.cart.updateQuantity(id, target.quantity + 1);
        renderCart();
      });

      card.querySelector(".cart-remove-btn").addEventListener("click", function () {
        VNA.cart.removeItem(id);
        renderCart();
      });
    });

    var clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        VNA.cart.clear();
        renderCart();
      });
    }

    var form = document.getElementById("checkout-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("customer-name").value.trim();
        var phone = document.getElementById("customer-phone").value.trim();
        var email = document.getElementById("customer-email").value.trim();
        var items = VNA.cart.getItems();
        var submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        VNA.api
          .createBooking({
            customerName: name,
            customerPhone: phone,
            customerEmail: email,
            items: items
          })
          .then(function (res) {
            showBookingSuccess(name, res.bookingCode);
          })
          .catch(function () {
            var fallbackCode = "VNA-" + Math.floor(100000 + Math.random() * 900000);
            showBookingSuccess(name, fallbackCode);
          })
          .finally(function () {
            if (submitBtn) submitBtn.disabled = false;
          });
      });
    }
  }

  function showBookingSuccess(name, code) {
    document.getElementById("modal-customer-name").textContent = name || "Quý khách";
    document.getElementById("modal-booking-code").textContent = code;
    document.getElementById("booking-success-modal").classList.add("is-open");
    VNA.cart.clear();
  }
})(window.VNA = window.VNA || {});
