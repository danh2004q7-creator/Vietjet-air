(function (VNA) {
  var selectedCabin = "economy";
  var quantity = 1;
  var currentFlight = null;

  document.addEventListener("DOMContentLoaded", function () {
    VNA.components.renderNavbar("flights");
    VNA.components.renderFooter();

    var id = VNA.url.getParam("id");
    var cabinParam = VNA.url.getParam("cabin");
    if (cabinParam === "business" || cabinParam === "economy") {
      selectedCabin = cabinParam;
    }

    VNA.api.ready().then(function () {
      currentFlight = VNA.getFlightById(id) || VNA.FLIGHTS[0];
      renderDetail();
    });
  });

  function renderDetail() {
    var root = document.getElementById("flight-detail-root");
    if (!currentFlight) {
      root.innerHTML =
        '<div class="empty-state">' +
        '  <h2 class="empty-state__title">Không tìm thấy thông tin chuyến bay</h2>' +
        '  <a href="flights.html" class="btn btn--primary">Quay lại danh sách chuyến bay</a>' +
        "</div>";
      return;
    }

    var airline = VNA.getAirlineById(currentFlight.airlineId);
    var eco = currentFlight.fares.economy;
    var biz = currentFlight.fares.business;

    root.innerHTML =
      '<section class="card detail-summary-card">' +
      '  <div class="detail-header">' +
      '    <div style="display:flex;align-items:center;gap:14px;">' +
      '      <img class="flight-card__logo" src="' + airline.logo + '" alt="Logo ' + VNA.format.escapeHTML(airline.name) + '">' +
      "      <div>" +
      '        <h1 style="font-size:1.5rem;font-weight:800;">' +
                 VNA.format.escapeHTML(currentFlight.originCity) + " (" + currentFlight.originCode + ") → " +
                 VNA.format.escapeHTML(currentFlight.destinationCity) + " (" + currentFlight.destinationCode + ")" +
      "        </h1>" +
      '        <p style="color:var(--color-text-muted);font-size:0.95rem;">' +
                 VNA.format.escapeHTML(airline.name) + " • Số hiệu <strong>" + VNA.format.escapeHTML(currentFlight.flightNumber) + "</strong> • " +
                 VNA.format.escapeHTML(currentFlight.stopLabel) +
      "        </p>" +
      "      </div>" +
      "    </div>" +
      '    <span class="badge badge--primary">Ngày bay: ' + VNA.format.dateVN(currentFlight.departureDate) + "</span>" +
      "  </div>" +
      '  <div class="detail-specs-grid">' +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Điểm đi → Điểm đến</div>' +
      '      <div class="spec-box__value">' + VNA.format.escapeHTML(currentFlight.originCity) + " → " + VNA.format.escapeHTML(currentFlight.destinationCity) + "</div>" +
      "    </div>" +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Giờ bay &amp; Thời gian bay</div>' +
      '      <div class="spec-box__value">' + currentFlight.departureTime + " – " + currentFlight.arrivalTime + " (" + VNA.format.duration(currentFlight.durationMinutes) + ")</div>" +
      "    </div>" +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Hãng hàng không</div>' +
      '      <div class="spec-box__value">' + VNA.format.escapeHTML(airline.name) + "</div>" +
      "    </div>" +
      '    <div class="spec-box">' +
      '      <div class="spec-box__label">Loại máy bay</div>' +
      '      <div class="spec-box__value">' + VNA.format.escapeHTML(currentFlight.aircraft) + "</div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      '<section aria-label="Chọn hạng vé">' +
      '  <h2 class="fare-section-title">Chọn Giá Vé &amp; Hạng Dịch Vụ</h2>' +
      '  <div class="fare-cards-grid">' +
           renderFareCard("economy", eco, false) +
           renderFareCard("business", biz, true) +
      "  </div>" +
      "</section>" +

      '<section class="booking-bar" aria-label="Xác nhận chọn chuyến bay">' +
      '  <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">' +
      '    <div>' +
      '      <div style="font-size:0.85rem;color:var(--color-text-light);">Số lượng hành khách</div>' +
      '      <div class="qty-control" style="margin-top:4px;">' +
      '        <button type="button" id="flight-qty-dec" aria-label="Giảm số lượng">−</button>' +
      '        <span id="flight-qty-val">1</span>' +
      '        <button type="button" id="flight-qty-inc" aria-label="Tăng số lượng">+</button>' +
      "      </div>" +
      "    </div>" +
      '    <div>' +
      '      <div style="font-size:0.85rem;color:var(--color-text-light);">Hạng vé đang chọn: <strong id="selected-cabin-label"></strong></div>' +
      '      <div class="price-text" id="flight-total-price" style="font-size:1.55rem;"></div>' +
      "    </div>" +
      "  </div>" +
      '  <div style="display:flex;gap:12px;flex-wrap:wrap;">' +
      '    <a href="flights.html" class="btn btn--outline btn--lg">← Chọn chuyến khác</a>' +
      '    <button type="button" id="add-flight-cart-btn" class="btn btn--primary btn--lg">Chọn Chuyến Bay &amp; Lưu Giỏ Hàng</button>' +
      "  </div>" +
      "</section>";

    bindDetailEvents();
    syncSelectionUI();
  }

  function renderFareCard(key, fare, isBusiness) {
    var benefitsHtml = fare.benefits
      .map(function (b) {
        return (
          '<li class="fare-benefit-item">' +
          '  <span class="fare-benefit-item__check" aria-hidden="true">✓</span>' +
          "  <span>" + VNA.format.escapeHTML(b) + "</span>" +
          "</li>"
        );
      })
      .join("");

    var badgeHtml = isBusiness
      ? '<span class="badge badge--accent">Trải nghiệm cao cấp</span>'
      : '<span class="badge badge--primary">Tiết kiệm</span>';

    return (
      '<article class="fare-card ' + (isBusiness ? "fare-card--business" : "") + '" data-cabin="' + key + '" tabindex="0" role="button">' +
      '  <div class="fare-card__head">' +
      "    <div>" +
      '      <div class="fare-card__name">' + VNA.format.escapeHTML(fare.name) + "</div>" +
      '      <div class="fare-card__sub">' + VNA.format.escapeHTML(fare.subtitle) + "</div>" +
      "    </div>" +
      badgeHtml +
      "  </div>" +
      '  <div class="fare-card__price-box">' +
      '    <span class="price-text fare-card__price">' + VNA.format.currency(fare.price) + "</span>" +
      '    <span class="fare-card__per"> / hành khách</span>' +
      "  </div>" +
      '  <ul class="fare-card__benefits">' + benefitsHtml + "</ul>" +
      '  <div class="fare-card__foot">' +
      '    <button type="button" class="btn btn--outline btn--block fare-select-btn" data-cabin="' + key + '">Chọn ' + VNA.format.escapeHTML(fare.name) + "</button>" +
      "  </div>" +
      "</article>"
    );
  }

  function bindDetailEvents() {
    document.querySelectorAll(".fare-card").forEach(function (card) {
      function select() {
        selectedCabin = card.getAttribute("data-cabin");
        syncSelectionUI();
      }
      card.addEventListener("click", select);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    });

    document.getElementById("flight-qty-dec").addEventListener("click", function () {
      if (quantity > 1) {
        quantity -= 1;
        syncSelectionUI();
      }
    });

    document.getElementById("flight-qty-inc").addEventListener("click", function () {
      if (quantity < 9) {
        quantity += 1;
        syncSelectionUI();
      }
    });

    document.getElementById("add-flight-cart-btn").addEventListener("click", function () {
      var airline = VNA.getAirlineById(currentFlight.airlineId);
      var fare = currentFlight.fares[selectedCabin];

      VNA.cart.addItem({
        cartItemId: currentFlight.id + "_" + selectedCabin,
        type: "flight",
        itemId: currentFlight.id,
        title: currentFlight.originCity + " (" + currentFlight.originCode + ") → " + currentFlight.destinationCity + " (" + currentFlight.destinationCode + ")",
        subtitle: airline.name + " • " + currentFlight.flightNumber + " • " + fare.name + " (" + currentFlight.aircraft + ")",
        departureDate: currentFlight.departureDate,
        unitPrice: fare.price,
        quantity: quantity,
        meta: {
          cabinClass: selectedCabin,
          aircraft: currentFlight.aircraft,
          flightNumber: currentFlight.flightNumber
        }
      });

      VNA.components.showToast(
        "Đã lưu chuyến bay vào Giỏ hàng!",
        currentFlight.flightNumber + " (" + fare.name + ") × " + quantity + " hành khách",
        "cart.html",
        "Xem Giỏ Hàng →"
      );
    });
  }

  function syncSelectionUI() {
    var fare = currentFlight.fares[selectedCabin];
    document.querySelectorAll(".fare-card").forEach(function (card) {
      var isMatch = card.getAttribute("data-cabin") === selectedCabin;
      card.classList.toggle("is-selected", isMatch);
      var btn = card.querySelector(".fare-select-btn");
      if (btn) {
        btn.className = "btn btn--block fare-select-btn " + (isMatch ? "btn--primary" : "btn--outline");
        btn.textContent = isMatch ? "Đang chọn ✓" : "Chọn " + currentFlight.fares[card.getAttribute("data-cabin")].name;
      }
    });

    document.getElementById("flight-qty-val").textContent = String(quantity);
    document.getElementById("selected-cabin-label").textContent = fare.name;
    document.getElementById("flight-total-price").textContent = VNA.format.currency(fare.price * quantity);
  }
})(window.VNA = window.VNA || {});
