(function (VNA) {
  var state = {
    origin: "",
    dest: "",
    sort: "default",
    journeys: [],      // ["round-trip", "one-way", "multi-city"]
    directOnly: false, // stops === 0
    airlines: [],
    timeBuckets: [],
    cabin: "economy"
  };

  document.addEventListener("DOMContentLoaded", function () {
    VNA.components.renderNavbar("flights");
    VNA.components.renderFooter();

    VNA.api.ready().then(function () {
      populateRouteSelects();
      populateAirlinesFilter();
      hydrateStateFromUrl();
      bindEvents();
      applyAndRender();
    });
  });

  function populateRouteSelects() {
    var originEl = document.getElementById("filter-origin");
    var destEl = document.getElementById("filter-dest");
    var opts = VNA.AIRPORTS.map(function (ap) {
      return '<option value="' + ap.code + '">' + ap.city + " (" + ap.code + ")</option>";
    }).join("");

    originEl.innerHTML = '<option value="">Tất cả điểm đi</option>' + opts;
    destEl.innerHTML = '<option value="">Tất cả điểm đến</option>' + opts;
  }

  function populateAirlinesFilter() {
    var container = document.getElementById("filter-airlines-list");
    container.innerHTML = VNA.AIRLINES.map(function (a) {
      return (
        '<label class="filter-option">' +
        '  <input type="checkbox" name="flightAirline" value="' + a.id + '">' +
        "  <span>" + VNA.format.escapeHTML(a.name) + "</span>" +
        "</label>"
      );
    }).join("");
  }

  function hydrateStateFromUrl() {
    var origin = VNA.url.getParam("origin");
    var dest = VNA.url.getParam("dest");
    var trip = VNA.url.getParam("trip");
    var airline = VNA.url.getParam("airline");
    var date = VNA.url.getParam("date");

    if (origin) {
      state.origin = origin;
      document.getElementById("filter-origin").value = origin;
    }
    if (dest) {
      state.dest = dest;
      document.getElementById("filter-dest").value = dest;
    }
    if (trip === "round-trip" || trip === "one-way" || trip === "multi-city") {
      state.journeys = [trip];
      var cb = document.querySelector('input[name="flightJourney"][value="' + trip + '"]');
      if (cb) cb.checked = true;
    }
    if (airline) {
      state.airlines = [airline];
      var airlineCb = document.querySelector('input[name="flightAirline"][value="' + airline + '"]');
      if (airlineCb) airlineCb.checked = true;
    }

    var bannerDesc = document.getElementById("flights-banner-desc");
    if (origin || dest || airline || date) {
      var parts = [];
      if (origin || dest) {
        parts.push("Chặng: " + (origin || "Mọi nơi") + " → " + (dest || "Mọi nơi"));
      }
      if (date) {
        parts.push("Ngày đi: " + VNA.format.dateVN(date));
      }
      if (airline) {
        parts.push("Hãng: " + VNA.getAirlineById(airline).name);
      }
      bannerDesc.textContent = parts.join(" • ");
    }
  }

  function bindEvents() {
    var toggleBtn = document.getElementById("toggle-flight-filters");
    var sidebar = document.getElementById("flight-filter-sidebar");
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener("click", function () {
        sidebar.classList.toggle("is-open");
      });
    }

    document.getElementById("filter-origin").addEventListener("change", function (e) {
      state.origin = e.target.value;
      applyAndRender();
    });

    document.getElementById("filter-dest").addEventListener("change", function (e) {
      state.dest = e.target.value;
      applyAndRender();
    });

    document.getElementById("filter-flight-sort").addEventListener("change", function (e) {
      state.sort = e.target.value;
      applyAndRender();
    });

    document.querySelectorAll('input[name="flightJourney"]').forEach(function (el) {
      el.addEventListener("change", function () {
        state.journeys = getCheckedValues('input[name="flightJourney"]');
        applyAndRender();
      });
    });

    document.querySelectorAll('input[name="flightStop"]').forEach(function (el) {
      el.addEventListener("change", function () {
        state.directOnly = el.checked;
        applyAndRender();
      });
    });

    document.querySelectorAll('input[name="flightAirline"]').forEach(function (el) {
      el.addEventListener("change", function () {
        state.airlines = getCheckedValues('input[name="flightAirline"]');
        applyAndRender();
      });
    });

    document.querySelectorAll('input[name="flightTime"]').forEach(function (el) {
      el.addEventListener("change", function () {
        state.timeBuckets = getCheckedValues('input[name="flightTime"]');
        applyAndRender();
      });
    });

    document.querySelectorAll('input[name="flightCabin"]').forEach(function (el) {
      el.addEventListener("change", function () {
        if (el.checked) {
          state.cabin = el.value;
          applyAndRender();
        }
      });
    });

    document.getElementById("reset-flight-filters").addEventListener("click", resetFilters);
  }

  function getCheckedValues(selector) {
    return Array.prototype.slice
      .call(document.querySelectorAll(selector + ":checked"))
      .map(function (el) {
        return el.value;
      });
  }

  function resetFilters() {
    state.origin = "";
    state.dest = "";
    state.sort = "default";
    state.journeys = [];
    state.directOnly = false;
    state.airlines = [];
    state.timeBuckets = [];
    state.cabin = "economy";

    document.getElementById("filter-origin").value = "";
    document.getElementById("filter-dest").value = "";
    document.getElementById("filter-flight-sort").value = "default";
    document.querySelectorAll("#flight-filter-sidebar input[type='checkbox']").forEach(function (cb) {
      cb.checked = false;
    });
    var ecoRadio = document.querySelector('input[name="flightCabin"][value="economy"]');
    if (ecoRadio) ecoRadio.checked = true;

    document.getElementById("flights-banner-desc").textContent =
      "Lọc nhanh theo giá vé, loại hành trình, hãng hàng không, giờ cất cánh và hạng dịch vụ.";

    applyAndRender();
  }

  function getFilteredFlights() {
    var list = VNA.FLIGHTS.filter(function (f) {
      if (state.origin && f.originCode !== state.origin) return false;
      if (state.dest && f.destinationCode !== state.dest) return false;

      if (state.journeys.length > 0 && state.journeys.indexOf(f.tripType) === -1) {
        return false;
      }

      if (state.directOnly && f.stops !== 0) {
        return false;
      }

      if (state.airlines.length > 0 && state.airlines.indexOf(f.airlineId) === -1) {
        return false;
      }

      if (state.timeBuckets.length > 0) {
        var timeMatch = state.timeBuckets.some(function (bucket) {
          return VNA.format.isTimeInBucket(f.departureTime, bucket);
        });
        if (!timeMatch) return false;
      }

      return true;
    });

    if (state.sort === "price-asc") {
      list.sort(function (a, b) {
        return a.fares[state.cabin].price - b.fares[state.cabin].price;
      });
    } else if (state.sort === "price-desc") {
      list.sort(function (a, b) {
        return b.fares[state.cabin].price - a.fares[state.cabin].price;
      });
    }

    return list;
  }

  function applyAndRender() {
    var flights = getFilteredFlights();
    var countEl = document.getElementById("flights-count");
    var listEl = document.getElementById("flights-list");
    var cabinLabel = state.cabin === "business" ? "Hạng Thương Gia" : "Hạng Phổ Thông";

    countEl.innerHTML =
      "Tìm thấy <strong>" + flights.length + "</strong> chuyến bay (" + cabinLabel + ")";

    if (flights.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state">' +
        '  <div class="empty-state__icon">✈</div>' +
        '  <h3 class="empty-state__title">Không tìm thấy chuyến bay phù hợp</h3>' +
        '  <p class="empty-state__desc">Hãy thử thay đổi điểm đi/đến hoặc xóa bớt các điều kiện lọc ở cột bên trái.</p>' +
        '  <button type="button" id="empty-reset-flights" class="btn btn--primary">Xóa tất cả bộ lọc</button>' +
        "</div>";
      document.getElementById("empty-reset-flights").addEventListener("click", resetFilters);
      return;
    }

    var tripLabels = {
      "round-trip": "Khứ hồi",
      "one-way": "Một chiều",
      "multi-city": "Nhiều thành phố"
    };

    listEl.innerHTML = flights
      .map(function (f) {
        var airline = VNA.getAirlineById(f.airlineId);
        var fare = f.fares[state.cabin];
        var servicesHtml = f.services
          .map(function (s) {
            return '<span class="tag">' + VNA.format.escapeHTML(s) + "</span>";
          })
          .join("");

        return (
          '<article class="card card--interactive flight-card" data-flight-id="' + f.id + '" tabindex="0">' +
          '  <div class="flight-card__airline">' +
          '    <img class="flight-card__logo" src="' + airline.logo + '" alt="Logo ' + VNA.format.escapeHTML(airline.name) + '">' +
          "    <div>" +
          '      <div class="flight-card__airline-name">' + VNA.format.escapeHTML(airline.name) + "</div>" +
          '      <div class="flight-card__code">' + VNA.format.escapeHTML(f.flightNumber) + " • " + VNA.format.escapeHTML(tripLabels[f.tripType] || "") + "</div>" +
          '      <div class="flight-card__date">Ngày bay: ' + VNA.format.dateVN(f.departureDate) + "</div>" +
          "    </div>" +
          "  </div>" +
          '  <div class="flight-card__route">' +
          '    <div class="flight-timeline">' +
          '      <div class="flight-point">' +
          '        <div class="flight-point__time">' + f.departureTime + "</div>" +
          '        <div class="flight-point__code">' + f.originCode + " • " + VNA.format.escapeHTML(f.originCity) + "</div>" +
          "      </div>" +
          '      <div class="flight-duration-bar">' +
          '        <div class="flight-duration-bar__time">' + VNA.format.duration(f.durationMinutes) + "</div>" +
          '        <div class="flight-duration-bar__line"></div>' +
          '        <div class="flight-duration-bar__stops">' + VNA.format.escapeHTML(f.stopLabel) + "</div>" +
          "      </div>" +
          '      <div class="flight-point">' +
          '        <div class="flight-point__time">' + f.arrivalTime + "</div>" +
          '        <div class="flight-point__code">' + f.destinationCode + " • " + VNA.format.escapeHTML(f.destinationCity) + "</div>" +
          "      </div>" +
          "    </div>" +
          '    <div class="tag-list">' + servicesHtml + "</div>" +
          "  </div>" +
          '  <div class="flight-card__action">' +
          '    <span class="flight-card__cabin-label">' + VNA.format.escapeHTML(fare.name) + "</span>" +
          '    <div class="price-text flight-card__price">' + VNA.format.currency(fare.price) + "</div>" +
          '    <button type="button" class="btn btn--primary">Chọn chuyến bay</button>' +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    listEl.querySelectorAll(".flight-card").forEach(function (card) {
      function goDetail() {
        var flightId = card.getAttribute("data-flight-id");
        window.location.href = VNA.url.buildUrl("flight-detail.html", {
          id: flightId,
          cabin: state.cabin
        });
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
