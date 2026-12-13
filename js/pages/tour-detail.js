(function (VNA) {
  var quantity = 1;
  var currentTour = null;

  document.addEventListener("DOMContentLoaded", function () {
    VNA.components.renderNavbar("tours");
    VNA.components.renderFooter();

    var id = VNA.url.getParam("id");
    VNA.api.ready().then(function () {
      currentTour = VNA.getTourById(id) || VNA.TOURS[0];
      renderDetail();
    });
  });

  function renderDetail() {
    var root = document.getElementById("tour-detail-root");
    if (!currentTour) {
      root.innerHTML =
        '<div class="empty-state">' +
        '  <h2 class="empty-state__title">Không tìm thấy thông tin tour</h2>' +
        '  <a href="tours.html" class="btn btn--primary">Quay lại danh sách Tour</a>' +
        "</div>";
      return;
    }

    var airline = VNA.getAirlineById(currentTour.airlineId);
    var servicesHtml = currentTour.services
      .map(function (s) {
        return '<span class="badge badge--primary">✓ ' + VNA.format.escapeHTML(s) + "</span>";
      })
      .join("");

    var itineraryHtml = currentTour.itinerary
      .map(function (dayObj, idx) {
        var openCls = idx === 0 ? " is-open" : "";
        var activitiesHtml = dayObj.activities
          .map(function (act) {
            return "<li>" + VNA.format.escapeHTML(act) + "</li>";
          })
          .join("");

        return (
          '<article class="itinerary-day' + openCls + '">' +
          '  <button type="button" class="itinerary-day__trigger" aria-expanded="' + (idx === 0 ? "true" : "false") + '">' +
          "    <span>" +
          '      <span class="itinerary-day__badge">Ngày ' + dayObj.day + "</span>" +
                 VNA.format.escapeHTML(dayObj.title) +
          "    </span>" +
          '    <span class="itinerary-arrow">' + (idx === 0 ? "▲" : "▼") + "</span>" +
          "  </button>" +
          '  <div class="itinerary-day__body">' +
          '    <ul class="itinerary-activities">' + activitiesHtml + "</ul>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    root.innerHTML =
      '<section class="tour-detail-hero">' +
      '  <div class="tour-detail-cover">' +
      '    <img src="' + currentTour.thumbnail + '" alt="' + VNA.format.escapeHTML(currentTour.title) + '" width="600" height="400">' +
      "  </div>" +
      '  <div class="card tour-detail-box">' +
      '    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
      '      <span class="tour-card__agency">' + VNA.format.escapeHTML(currentTour.travelAgency) + "</span>" +
      '      <span class="badge badge--accent">' + VNA.format.escapeHTML(currentTour.durationLabel) + "</span>" +
      "    </div>" +
      '    <h1 style="font-size:1.5rem;font-weight:800;line-height:1.3;">' + VNA.format.escapeHTML(currentTour.title) + "</h1>" +
      '    <div class="tag-list">' + servicesHtml + "</div>" +
      '    <div style="padding:14px;background:var(--color-bg-subtle);border:1px solid var(--color-border);border-radius:var(--radius-sm);margin-top:auto;">' +
      '      <div style="font-size:0.85rem;color:var(--color-text-light);">Giá trọn gói mỗi khách</div>' +
      '      <div class="price-text" style="font-size:1.75rem;">' + VNA.format.currency(currentTour.price) + "</div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      '<section class="card detail-summary-card">' +
      '  <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:14px;">Thông Tin Chuyến Bay Trong Tour</h2>' +
      '  <div class="detail-specs-grid">' +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Điểm đi → Điểm đến</div>' +
      '      <div class="spec-box__value">' + VNA.format.escapeHTML(currentTour.originCity) + " → " + VNA.format.escapeHTML(currentTour.destinationCity) + "</div>" +
      "    </div>" +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Ngày &amp; Thời gian bay</div>' +
      '      <div class="spec-box__value">' + VNA.format.dateVN(currentTour.departureDate) + " (" + currentTour.departureTime + ") • " + VNA.format.escapeHTML(currentTour.flightDuration) + "</div>" +
      "    </div>" +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Hãng hàng không</div>' +
      '      <div class="spec-box__value" style="display:flex;align-items:center;gap:8px;">' +
      '        <img class="airline-mini-logo" src="' + airline.logo + '" alt="' + VNA.format.escapeHTML(airline.name) + '">' +
      "        <span>" + VNA.format.escapeHTML(airline.name) + "</span>" +
      "      </div>" +
      "    </div>" +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Loại máy bay</div>' +
      '      <div class="spec-box__value">' + VNA.format.escapeHTML(currentTour.aircraft) + "</div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      '<section style="margin-bottom:28px;">' +
      '  <div class="itinerary-header">' +
      '    <h2 style="font-size:1.3rem;font-weight:700;">Lịch Trình Chuyến Đi (' + VNA.format.escapeHTML(currentTour.durationLabel) + ")</h2>" +
      '    <button type="button" id="toggle-all-itinerary" class="btn btn--outline">Mở tất cả ngày</button>' +
      "  </div>" +
      '  <div class="itinerary-list" id="itinerary-list">' + itineraryHtml + "</div>" +
      "</section>" +

      '<section class="booking-bar" aria-label="Đặt tour du lịch">' +
      '  <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">' +
      '    <div>' +
      '      <div style="font-size:0.85rem;color:var(--color-text-light);">Số lượng hành khách</div>' +
      '      <div class="qty-control" style="margin-top:4px;">' +
      '        <button type="button" id="tour-qty-dec" aria-label="Giảm số lượng">−</button>' +
      '        <span id="tour-qty-val">1</span>' +
      '        <button type="button" id="tour-qty-inc" aria-label="Tăng số lượng">+</button>' +
      "      </div>" +
      "    </div>" +
      '    <div>' +
      '      <div style="font-size:0.85rem;color:var(--color-text-light);">Tổng tiền tour tạm tính</div>' +
      '      <div class="price-text" id="tour-total-price" style="font-size:1.55rem;">' + VNA.format.currency(currentTour.price) + "</div>" +
      "    </div>" +
      "  </div>" +
      '  <div style="display:flex;gap:12px;flex-wrap:wrap;">' +
      '    <a href="tours.html" class="btn btn--outline btn--lg">← Xem tour khác</a>' +
      '    <button type="button" id="add-tour-cart-btn" class="btn btn--primary btn--lg">Chọn Tour &amp; Lưu Giỏ Hàng</button>' +
      "  </div>" +
      "</section>";

    bindEvents();
  }

  function bindEvents() {
    // Itinerary accordion
    document.querySelectorAll(".itinerary-day__trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dayCard = btn.closest(".itinerary-day");
        var isOpen = dayCard.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        btn.querySelector(".itinerary-arrow").textContent = isOpen ? "▲" : "▼";
      });
    });

    var allExpanded = false;
    document.getElementById("toggle-all-itinerary").addEventListener("click", function (e) {
      allExpanded = !allExpanded;
      document.querySelectorAll(".itinerary-day").forEach(function (card) {
        card.classList.toggle("is-open", allExpanded);
        var btn = card.querySelector(".itinerary-day__trigger");
        btn.setAttribute("aria-expanded", allExpanded ? "true" : "false");
        btn.querySelector(".itinerary-arrow").textContent = allExpanded ? "▲" : "▼";
      });
      e.target.textContent = allExpanded ? "Thu gọn tất cả" : "Mở tất cả ngày";
    });

    function syncPrice() {
      document.getElementById("tour-qty-val").textContent = String(quantity);
      document.getElementById("tour-total-price").textContent = VNA.format.currency(currentTour.price * quantity);
    }

    document.getElementById("tour-qty-dec").addEventListener("click", function () {
      if (quantity > 1) {
        quantity -= 1;
        syncPrice();
      }
    });

    document.getElementById("tour-qty-inc").addEventListener("click", function () {
      if (quantity < 15) {
        quantity += 1;
        syncPrice();
      }
    });

    document.getElementById("add-tour-cart-btn").addEventListener("click", function () {
      var airline = VNA.getAirlineById(currentTour.airlineId);
      VNA.cart.addItem({
        cartItemId: currentTour.id,
        type: "tour",
        itemId: currentTour.id,
        title: currentTour.title,
        subtitle: currentTour.travelAgency + " • " + currentTour.durationLabel + " • " + airline.name + " (" + currentTour.aircraft + ")",
        departureDate: currentTour.departureDate,
        unitPrice: currentTour.price,
        quantity: quantity,
        meta: {
          airlineName: airline.name,
          aircraft: currentTour.aircraft
        }
      });

      VNA.components.showToast(
        "Đã lưu tour vào Giỏ hàng!",
        currentTour.title + " × " + quantity + " khách",
        "cart.html",
        "Xem Giỏ Hàng →"
      );
    });
  }
})(window.VNA = window.VNA || {});
