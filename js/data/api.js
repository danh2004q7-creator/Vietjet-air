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

  function getSupabaseConfig() {
    var cfg = VNA.SUPABASE_CONFIG;
    if (cfg && cfg.url && cfg.publishableKey) {
      return {
        url: cfg.url.replace(/\/+$/, ""),
        key: cfg.publishableKey
      };
    }
    return null;
  }

  function supabaseGet(cfg, pathAndQuery) {
    return fetch(cfg.url + "/rest/v1/" + pathAndQuery, {
      method: "GET",
      cache: "no-store",
      headers: {
        apikey: cfg.key,
        Accept: "application/json"
      }
    }).then(function (res) {
      return res.json().then(function (body) {
        if (!res.ok) {
          throw new Error((body && body.message) || "HTTP " + res.status);
        }
        return body;
      });
    });
  }

  function sortByOrder(list, field) {
    return (list || []).slice().sort(function (a, b) {
      return (Number(a[field]) || 0) - (Number(b[field]) || 0);
    });
  }

  function mapSupabaseFlights(rows) {
    return (rows || []).map(function (r) {
      var faresMap = {};
      (r.flight_fares || []).forEach(function (fare) {
        faresMap[fare.cabin_class] = {
          name: fare.name,
          subtitle: fare.subtitle,
          price: Number(fare.price),
          benefits: sortByOrder(fare.flight_fare_benefits, "sort_order").map(function (b) {
            return b.benefit;
          })
        };
      });

      return {
        id: r.id,
        airlineId: r.airline_id,
        flightNumber: r.flight_number,
        originCode: r.origin_code,
        originCity: r.origin_city,
        destinationCode: r.destination_code,
        destinationCity: r.destination_city,
        departureDate: r.departure_date,
        departureTime: r.departure_time,
        arrivalTime: r.arrival_time,
        durationMinutes: Number(r.duration_minutes),
        tripType: r.trip_type,
        stops: Number(r.stops),
        stopLabel: r.stop_label,
        aircraft: r.aircraft,
        services: sortByOrder(r.flight_services, "sort_order").map(function (s) {
          return s.service_name;
        }),
        fares: faresMap
      };
    });
  }

  function mapSupabaseTours(rows) {
    return (rows || []).map(function (r) {
      return {
        id: r.id,
        title: r.title,
        thumbnail: r.thumbnail,
        travelAgency: r.travel_agency,
        airlineId: r.airline_id,
        aircraft: r.aircraft,
        originCity: r.origin_city,
        destinationCity: r.destination_city,
        departureDate: r.departure_date,
        departureTime: r.departure_time,
        flightDuration: r.flight_duration,
        durationLabel: r.duration_label,
        daysCount: Number(r.days_count),
        nightsCount: Number(r.nights_count),
        price: Number(r.price),
        featured: Boolean(r.featured),
        services: sortByOrder(r.tour_services, "sort_order").map(function (s) {
          return s.service_name;
        }),
        itinerary: sortByOrder(r.tour_itinerary_days, "day_number").map(function (day) {
          return {
            day: Number(day.day_number),
            title: day.title,
            activities: sortByOrder(day.tour_itinerary_activities, "sort_order").map(function (act) {
              return act.activity;
            })
          };
        })
      };
    });
  }

  function loadFromSupabase(cfg) {
    var airlinesQuery = "airlines?select=id,name,code,logo,tagline&order=id.asc";
    var airportsQuery = "airports?select=code,city,airport";
    var flightsQuery =
      "flights?select=id,airline_id,flight_number,origin_code,origin_city,destination_code,destination_city,departure_date,departure_time,arrival_time,duration_minutes,trip_type,stops,stop_label,aircraft,flight_services(service_name,sort_order),flight_fares(cabin_class,name,subtitle,price,flight_fare_benefits(benefit,sort_order))&order=id.asc";
    var toursQuery =
      "tours?select=id,title,thumbnail,travel_agency,airline_id,aircraft,origin_city,destination_city,departure_date,departure_time,flight_duration,duration_label,days_count,nights_count,price,featured,tour_services(service_name,sort_order),tour_itinerary_days(day_number,title,tour_itinerary_activities(activity,sort_order))&order=id.asc";

    return Promise.all([
      supabaseGet(cfg, airlinesQuery),
      supabaseGet(cfg, airportsQuery),
      supabaseGet(cfg, flightsQuery),
      supabaseGet(cfg, toursQuery)
    ]).then(function (results) {
      var airlines = results[0];
      var airports = results[1];
      var flights = mapSupabaseFlights(results[2]);
      var tours = mapSupabaseTours(results[3]);

      if (Array.isArray(airlines) && airlines.length > 0) VNA.AIRLINES = airlines;
      if (Array.isArray(airports) && airports.length > 0) VNA.AIRPORTS = airports;
      if (Array.isArray(flights) && flights.length > 0) VNA.FLIGHTS = flights;
      if (Array.isArray(tours) && tours.length > 0) VNA.TOURS = tours;
      ensureLookupHelpers();

      return { source: "supabase" };
    });
  }

  function loadFromLocalServer() {
    if (window.location.protocol === "file:") {
      return Promise.resolve({ source: "static" });
    }

    return fetch("/api/bootstrap", {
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
      });
  }

  function loadBootstrap() {
    if (readyPromise) {
      return readyPromise;
    }

    var cfg = getSupabaseConfig();
    if (cfg) {
      readyPromise = loadFromSupabase(cfg).catch(function (sbErr) {
        console.warn("Không thể tải dữ liệu từ Supabase, thử fallback:", sbErr);
        return loadFromLocalServer().catch(function () {
          return { source: "fallback", error: sbErr };
        });
      });
      return readyPromise;
    }

    readyPromise = loadFromLocalServer().catch(function (err) {
      console.warn("Không thể tải dữ liệu từ API, dùng dữ liệu tĩnh dự phòng:", err);
      return { source: "fallback", error: err };
    });

    return readyPromise;
  }

  function createBooking(payload) {
    var cfg = getSupabaseConfig();
    if (cfg) {
      return fetch(cfg.url + "/rest/v1/rpc/create_booking", {
        method: "POST",
        headers: {
          apikey: cfg.key,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          p_customer_name: payload.customerName,
          p_customer_phone: payload.customerPhone,
          p_customer_email: payload.customerEmail,
          p_items: payload.items
        })
      }).then(function (res) {
        return res.json().then(function (body) {
          if (!res.ok) {
            throw new Error((body && body.message) || "Đặt chỗ trên Supabase thất bại");
          }
          return body;
        });
      });
    }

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
