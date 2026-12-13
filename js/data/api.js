(function (VNA) {
  var readyPromise = null;

  function ensureLookupHelpers() {
    VNA.getAirlineById = function (id) {
      var list = VNA.AIRLINES || [];
      return (
        list.find(function (a) {
          return a.id === id;
        }) || list[0]
      );
    };

    VNA.getFlightById = function (id) {
      var list = VNA.FLIGHTS || [];
      return list.find(function (f) {
        return f.id === id;
      });
    };

    VNA.getTourById = function (id) {
      var list = VNA.TOURS || [];
      return list.find(function (t) {
        return t.id === id;
      });
    };
  }

  ensureLookupHelpers();

  function loadBootstrap() {
    if (readyPromise) {
      return readyPromise;
    }

    if (window.location.protocol === "file:") {
      readyPromise = Promise.resolve({ source: "static" });
      return readyPromise;
    }

    readyPromise = fetch("/api/bootstrap", {
      method: "GET",
      cache: "no-store"
    })
      .then(function (res) {
        if (!res.ok) {
          throw new Error("HTTP " + res.status);
        }
        return res.json();
      })
      .then(function (data) {
        if (Array.isArray(data.airlines)) VNA.AIRLINES = data.airlines;
        if (Array.isArray(data.airports)) VNA.AIRPORTS = data.airports;
        if (Array.isArray(data.flights)) VNA.FLIGHTS = data.flights;
        if (Array.isArray(data.tours)) VNA.TOURS = data.tours;
        ensureLookupHelpers();
        return { source: "sqlite", data: data };
      })
      .catch(function (err) {
        console.warn("Không thể tải dữ liệu từ API SQLite, dùng dữ liệu tĩnh dự phòng:", err);
        return { source: "fallback", error: err };
      });

    return readyPromise;
  }

  function createBooking(payload) {
    if (window.location.protocol === "file:") {
      return Promise.reject(new Error("Offline file protocol"));
    }

    return fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().then(function (body) {
        if (!res.ok) {
          throw new Error(body.error || "Đặt chỗ thất bại");
        }
        return body;
      });
    });
  }

  VNA.api = {
    ready: loadBootstrap,
    createBooking: createBooking
  };
})(window.VNA = window.VNA || {});
