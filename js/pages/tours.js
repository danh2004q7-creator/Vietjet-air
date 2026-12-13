(function (VNA) {
  var state = {
    sort: "default",
    airlines: [],
    timeBuckets: [],
    highlightId: ""
  };

  document.addEventListener("DOMContentLoaded", function () {
    VNA.components.renderNavbar("tours");
    VNA.components.renderFooter();

    state.highlightId = VNA.url.getParam("highlight");
    VNA.api.ready().then(function () {
      populateAirlinesFilter();
      bindEvents();
      applyAndRender();

      if (state.highlightId) {
        var highlighted = document.querySelector('.tour-card[data-tour-id="' + state.highlightId + '"]');
        if (highlighted) {
          setTimeout(function () {
            highlighted.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 120);
        }
      }
    });
  });

  function populateAirlinesFilter() {
    var container = document.getElementById("tour-filter-airlines");
    container.innerHTML = VNA.AIRLINES.map(function (a) {
      return (
        '<label class="filter-option">' +
        '  <input type="checkbox" name="tourAirline" value="' + a.id + '">' +
        "  <span>" + VNA.format.escapeHTML(a.name) + "</span>" +
        "</label>"
      );
    }).join("");
  }

  function bindEvents() {
    var toggleBtn = document.getElementById("toggle-tour-filters");
    var sidebar = document.getElementById("tour-filter-sidebar");
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener("click", function () {
        sidebar.classList.toggle("is-open");
      });
    }

    document.getElementById("filter-tour-sort").addEventListener("change", function (e) {
      state.sort = e.target.value;
      applyAndRender();
    });

    document.querySelectorAll('input[name="tourAirline"]').forEach(function (el) {
      el.addEventListener("change", function () {
        state.airlines = getCheckedValues('input[name="tourAirline"]');
        applyAndRender();
      });
    });

    document.querySelectorAll('input[name="tourTime"]').forEach(function (el) {
      el.addEventListener("change", function () {
        state.timeBuckets = getCheckedValues('input[name="tourTime"]');
        applyAndRender();
      });
    });

    document.getElementById("reset-tour-filters").addEventListener("click", resetFilters);
  }

  function getCheckedValues(selector) {
    return Array.prototype.slice
      .call(document.querySelectorAll(selector + ":checked"))
      .map(function (el) {
        return el.value;
      });
  }

  function resetFilters() {
    state.sort = "default";
    state.airlines = [];
    state.timeBuckets = [];
    state.highlightId = "";

    document.getElementById("filter-tour-sort").value = "default";
    document.querySelectorAll("#tour-filter-sidebar input[type='checkbox']").forEach(function (cb) {
      cb.checked = false;
    });

    applyAndRender();
  }

  function getFilteredTours() {
    var list = VNA.TOURS.filter(function (t) {
      if (state.airlines.length > 0 && state.airlines.indexOf(t.airlineId) === -1) {
        return false;
      }

      if (state.timeBuckets.length > 0) {
        var timeMatch = state.timeBuckets.some(function (bucket) {
          return VNA.format.isTimeInBucket(t.departureTime, bucket);
        });
        if (!timeMatch) return false;
      }

      return true;
    });

    if (state.sort === "price-asc") {
      list.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (state.sort === "price-desc") {
      list.sort(function (a, b) {
        return b.price - a.price;
      });
    }

    return list;
  }

  function applyAndRender() {
    var tours = getFilteredTours();
    var countEl = document.getElementById("tours-count");
    var listEl = document.getElementById("tours-list");

    countEl.innerHTML = "Hiển thị <strong>" + tours.length + "</strong> tour du lịch phù hợp";

    if (tours.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state" style="grid-column: 1 / -1;">' +
        '  <div class="empty-state__icon">🗺</div>' +
        '  <h3 class="empty-state__title">Không tìm thấy tour du lịch phù hợp</h3>' +
        '  <p class="empty-state__desc">Vui lòng điều chỉnh hãng bay hoặc khung giờ cất cánh để xem thêm tour.</p>' +
        '  <button type="button" id="empty-reset-tours" class="btn btn--primary">Xóa bộ lọc</button>' +
        "</div>";
      document.getElementById("empty-reset-tours").addEventListener("click", resetFilters);
      return;
    }

    listEl.innerHTML = tours
      .map(function (tour) {
        var airline = VNA.getAirlineById(tour.airlineId);
        var highlightCls = tour.id === state.highlightId ? " is-highlighted" : "";
        var servicesHtml = tour.services
          .slice(0, 4)
          .map(function (s) {
            return '<span class="tag">' + VNA.format.escapeHTML(s) + "</span>";
          })
          .join("");

        return (
          '<article class="card card--interactive tour-card' + highlightCls + '" data-tour-id="' + tour.id + '" tabindex="0">' +
          '  <div class="tour-card__media">' +
          '    <img class="tour-card__img" src="' + tour.thumbnail + '" alt="' + VNA.format.escapeHTML(tour.title) + '" width="600" height="400" loading="lazy">' +
          '    <span class="tour-card__duration">' + VNA.format.escapeHTML(tour.durationLabel) + "</span>" +
          "  </div>" +
          '  <div class="tour-card__body">' +
          '    <div class="tour-card__agency">' + VNA.format.escapeHTML(tour.travelAgency) + "</div>" +
          '    <h3 class="tour-card__title">' + VNA.format.escapeHTML(tour.title) + "</h3>" +
          '    <div class="tour-card__meta">' +
          '      <div class="tour-card__airline-row">' +
          '        <img class="airline-mini-logo" src="' + airline.logo + '" alt="' + VNA.format.escapeHTML(airline.name) + '">' +
          "        <span><strong>" + VNA.format.escapeHTML(airline.name) + "</strong></span>" +
          "      </div>" +
          "      <span>📅 Ngày cất cánh: <strong>" + VNA.format.dateVN(tour.departureDate) + "</strong> • Giờ bay: <strong>" + tour.departureTime + "</strong></span>" +
          "      <span>⏱ Thời gian bay: <strong>" + VNA.format.escapeHTML(tour.flightDuration) + "</strong> (" + VNA.format.escapeHTML(tour.originCity) + " → " + VNA.format.escapeHTML(tour.destinationCity) + ")</span>" +
          "    </div>" +
          '    <div class="tag-list">' + servicesHtml + "</div>" +
          '    <div class="tour-card__footer">' +
          "      <div>" +
          '        <span class="tour-card__price-label">Giá tour / khách</span>' +
          '        <span class="price-text tour-card__price">' + VNA.format.currency(tour.price) + "</span>" +
          "      </div>" +
          '      <button type="button" class="btn btn--primary">Xem chi tiết</button>' +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    listEl.querySelectorAll(".tour-card").forEach(function (card) {
      function goDetail() {
        var tourId = card.getAttribute("data-tour-id");
        window.location.href = VNA.url.buildUrl("tour-detail.html", { id: tourId });
      }
      card.addEventListener("click", goDetail);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goDetail();
        }
      });
    });
  }
})(window.VNA = window.VNA || {});
