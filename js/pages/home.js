(function (VNA) {
  document.addEventListener("DOMContentLoaded", function () {
    VNA.components.renderNavbar("home");
    VNA.components.renderFooter();

    VNA.api.ready().then(function () {
      initSearchForm();
      renderFeaturedTours();
      renderAirlinesGrid();
    });
  });

  function initSearchForm() {
    var originSelect = document.getElementById("search-origin");
    var destSelect = document.getElementById("search-dest");
    var departInput = document.getElementById("search-depart-date");
    var returnInput = document.getElementById("search-return-date");
    var returnField = document.getElementById("return-date-field");
    var swapBtn = document.getElementById("swap-route-btn");
    var form = document.getElementById("home-search-form");
    var tripRadios = document.querySelectorAll('input[name="tripType"]');
    var tripPills = document.querySelectorAll(".trip-pill");

    // Populate airports
    var optionsHtml = VNA.AIRPORTS.map(function (ap) {
      return '<option value="' + ap.code + '">' + ap.city + " (" + ap.code + ")</option>";
    }).join("");

    originSelect.innerHTML = '<option value="">Tất cả điểm đi</option>' + optionsHtml;
    destSelect.innerHTML = '<option value="">Tất cả điểm đến</option>' + optionsHtml;

    originSelect.value = "HAN";
    destSelect.value = "SGN";

    // Default dates
    departInput.min = "2026-12-05";
    departInput.value = "2026-12-20";
    returnInput.min = "2026-12-05";
    returnInput.value = "2026-12-24";

    function syncTripTypeUI() {
      var selected = document.querySelector('input[name="tripType"]:checked').value;
      tripPills.forEach(function (pill) {
        var input = pill.querySelector("input");
        pill.classList.toggle("is-selected", input.checked);
      });
      if (selected === "one-way") {
        returnInput.disabled = true;
        returnInput.value = "";
        returnField.style.opacity = "0.55";
      } else {
        returnInput.disabled = false;
        if (!returnInput.value) {
          returnInput.value = "2026-12-24";
        }
        returnField.style.opacity = "1";
      }
    }

    tripRadios.forEach(function (radio) {
      radio.addEventListener("change", syncTripTypeUI);
    });
    syncTripTypeUI();

    departInput.addEventListener("change", function () {
      if (departInput.value) {
        returnInput.min = departInput.value;
        if (returnInput.value && returnInput.value < departInput.value) {
          returnInput.value = departInput.value;
        }
      }
    });

    if (swapBtn) {
      swapBtn.addEventListener("click", function () {
        var temp = originSelect.value;
        originSelect.value = destSelect.value;
        destSelect.value = temp;
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var tripType = document.querySelector('input[name="tripType"]:checked').value;
      var targetUrl = VNA.url.buildUrl("flights.html", {
        origin: originSelect.value,
        dest: destSelect.value,
        date: departInput.value,
        returnDate: tripType === "round-trip" ? returnInput.value : "",
        trip: tripType
      });
      window.location.href = targetUrl;
    });
  }

  function renderFeaturedTours() {
    var grid = document.getElementById("featured-tours-grid");
    if (!grid) return;

    var featured = VNA.TOURS.filter(function (t) {
      return t.featured;
    }).slice(0, 8);

    grid.innerHTML = featured
      .map(function (tour) {
        return (
          '<article class="card card--interactive tour-card" data-tour-id="' + tour.id + '" tabindex="0" role="link" aria-label="' + VNA.format.escapeHTML(tour.title) + '">' +
          '  <div class="tour-card__media">' +
          '    <img class="tour-card__img" src="' + tour.thumbnail + '" alt="' + VNA.format.escapeHTML(tour.title) + '" width="600" height="400" loading="lazy">' +
          '    <span class="tour-card__duration">' + VNA.format.escapeHTML(tour.durationLabel) + "</span>" +
          "  </div>" +
          '  <div class="tour-card__body">' +
          '    <div class="tour-card__agency">' + VNA.format.escapeHTML(tour.travelAgency) + "</div>" +
          '    <h3 class="tour-card__title">' + VNA.format.escapeHTML(tour.title) + "</h3>" +
          '    <div class="tour-card__meta">' +
          "      <span>✈ Khởi hành: " + VNA.format.escapeHTML(tour.originCity) + " → " + VNA.format.escapeHTML(tour.destinationCity) + "</span>" +
          "    </div>" +
          '    <div class="tour-card__footer">' +
          "      <div>" +
          '        <span class="tour-card__price-label">Giá trọn gói</span>' +
          '        <span class="price-text tour-card__price">' + VNA.format.currency(tour.price) + "</span>" +
          "      </div>" +
          '      <span class="badge badge--primary">Xem Tour →</span>' +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll(".tour-card").forEach(function (card) {
      function goToTours() {
        var tourId = card.getAttribute("data-tour-id");
        window.location.href = VNA.url.buildUrl("tours.html", { highlight: tourId });
      }
      card.addEventListener("click", goToTours);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToTours();
        }
      });
    });
  }

  function renderAirlinesGrid() {
    var grid = document.getElementById("airlines-grid");
    if (!grid) return;

    grid.innerHTML = VNA.AIRLINES.map(function (airline) {
      var href = VNA.url.buildUrl("flights.html", { airline: airline.id });
      return (
        '<a class="airline-logo-card" href="' + href + '" aria-label="Xem chuyến bay hãng ' + VNA.format.escapeHTML(airline.name) + '">' +
        '  <img class="airline-logo-card__img" src="' + airline.logo + '" alt="Logo ' + VNA.format.escapeHTML(airline.name) + '">' +
        '  <span class="airline-logo-card__name">' + VNA.format.escapeHTML(airline.name) + "</span>" +
        "</a>"
      );
    }).join("");
  }
})(window.VNA = window.VNA || {});
