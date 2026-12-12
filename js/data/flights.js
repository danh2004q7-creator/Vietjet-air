(function (VNA) {
  VNA.FLIGHTS = [
    {
      id: "FL001",
      airlineId: "vietnam-airlines",
      flightNumber: "VN 243",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "SGN",
      destinationCity: "TP. Hồ Chí Minh",
      departureDate: "2026-12-20",
      departureTime: "08:30",
      arrivalTime: "10:40",
      durationMinutes: 130,
      tripType: "round-trip",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A350-900",
      services: ["Hành lý 23kg", "Suất ăn nóng", "Chọn chỗ miễn phí"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Phổ thông Tiêu chuẩn",
          price: 1850000,
          benefits: [
            "Hành lý xách tay 10kg",
            "Hành lý ký gửi 23kg",
            "Suất ăn nóng & đồ uống miễn phí",
            "Đổi ngày bay có tính phí chênh lệch"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Thương gia Linh hoạt",
          price: 4650000,
          benefits: [
            "Hành lý xách tay 18kg",
            "Hành lý ký gửi 32kg",
            "Sử dụng phòng chờ Bông Sen hạng Thương Gia",
            "Ghế ngả phẳng 180° trên tàu thân rộng",
            "Ưu tiên làm thủ tục & lên máy bay",
            "Đổi / hoàn vé linh hoạt miễn phí"
          ]
        }
      }
    },
    {
      id: "FL002",
      airlineId: "vietjet-air",
      flightNumber: "VJ 127",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "SGN",
      destinationCity: "TP. Hồ Chí Minh",
      departureDate: "2026-12-20",
      departureTime: "05:45",
      arrivalTime: "07:55",
      durationMinutes: 130,
      tripType: "one-way",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A321neo",
      services: ["Xách tay 7kg", "Check-in online"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Eco Tiết kiệm",
          price: 1190000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Check-in trực tuyến nhanh chóng",
            "Mua thêm hành lý ký gửi linh hoạt",
            "Đổi chuyến có tính phí"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "SkyBoss Business",
          price: 3490000,
          benefits: [
            "Hành lý xách tay 14kg",
            "Hành lý ký gửi 30kg + 1 bộ dụng cụ golf",
            "Phòng chờ sang trọng & xe đưa đón riêng",
            "Suất ăn ẩm thực nóng & đồ uống tự chọn",
            "Bảo hiểm trễ chuyến & đổi lịch miễn phí"
          ]
        }
      }
    },
    {
      id: "FL003",
      airlineId: "bamboo-airways",
      flightNumber: "QH 215",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "SGN",
      destinationCity: "TP. Hồ Chí Minh",
      departureDate: "2026-12-20",
      departureTime: "14:15",
      arrivalTime: "16:25",
      durationMinutes: 130,
      tripType: "round-trip",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Boeing 787-9 Dreamliner",
      services: ["Hành lý 20kg", "Suất ăn nhẹ", "Giải trí màn hình"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Bamboo Economy",
          price: 1620000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Hành lý ký gửi 20kg",
            "Suất ăn nhẹ & nước uống miễn phí",
            "Chọn chỗ trước giờ bay"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Bamboo Business",
          price: 4200000,
          benefits: [
            "Hành lý xách tay 14kg",
            "Hành lý ký gửi 30kg",
            "Phòng chờ First Lounge sang trọng",
            "Khoang ghế Boeing 787-9 ngả phẳng",
            "Đổi tên & đổi giờ bay linh hoạt"
          ]
        }
      }
    },
    {
      id: "FL004",
      airlineId: "pacific-airlines",
      flightNumber: "BL 6011",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "DAD",
      destinationCity: "Đà Nẵng",
      departureDate: "2026-12-21",
      departureTime: "19:30",
      arrivalTime: "20:50",
      durationMinutes: 80,
      tripType: "one-way",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A320",
      services: ["Xách tay 7kg", "Tích điểm Bông Sen Vàng"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Tiết kiệm tối đa",
          price: 980000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Hành lý ký gửi 15kg",
            "Tích lũy dặm thưởng Lotusmiles",
            "Đổi ngày bay trước 24h có phí"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Ưu tiên cao cấp",
          price: 2590000,
          benefits: [
            "Hành lý xách tay 12kg",
            "Hành lý ký gửi 30kg",
            "Hàng ghế đầu rộng rãi thoáng chân",
            "Suất ăn & đồ uống không giới hạn",
            "Ưu tiên quầy thủ tục & hành lý"
          ]
        }
      }
    },
    {
      id: "FL005",
      airlineId: "vietnam-airlines",
      flightNumber: "VN 185",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "DAD",
      destinationCity: "Đà Nẵng",
      departureDate: "2026-12-21",
      departureTime: "07:15",
      arrivalTime: "08:35",
      durationMinutes: 80,
      tripType: "round-trip",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A321neo",
      services: ["Hành lý 23kg", "Đồ uống miễn phí", "Phòng chờ Lotus"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Phổ thông Linh hoạt",
          price: 1350000,
          benefits: [
            "Hành lý xách tay 10kg",
            "Hành lý ký gửi 23kg",
            "Nước uống & khăn lạnh miễn phí",
            "Miễn phí chọn chỗ tiêu chuẩn"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Thương gia Chuẩn 4 sao",
          price: 3150000,
          benefits: [
            "Hành lý xách tay 18kg",
            "Hành lý ký gửi 32kg",
            "Phòng chờ Bông Sen trước chuyến bay",
            "Suất ăn đặc sản miền Trung",
            "Hoàn / đổi vé miễn phí"
          ]
        }
      }
    },
    {
      id: "FL006",
      airlineId: "vietjet-air",
      flightNumber: "VJ 459",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "PQC",
      destinationCity: "Phú Quốc",
      departureDate: "2026-12-22",
      departureTime: "10:20",
      arrivalTime: "12:30",
      durationMinutes: 130,
      tripType: "round-trip",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A321",
      services: ["Xách tay 7kg", "Ký gửi 20kg", "Đổi lịch linh hoạt"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Deluxe Trọn gói",
          price: 1790000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Hành lý ký gửi 20kg",
            "Miễn phí chọn chỗ ngồi yêu thích",
            "Thay đổi chuyến bay miễn phí"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "SkyBoss Đảo Ngọc",
          price: 4100000,
          benefits: [
            "Hành lý xách tay 14kg",
            "Hành lý ký gửi 30kg",
            "Phòng chờ VIP sân bay Nội Bài",
            "Xe riêng đưa đón ra tàu bay",
            "Suất ăn nóng & đồ uống miễn phí"
          ]
        }
      }
    },
    {
      id: "FL007",
      airlineId: "singapore-airlines",
      flightNumber: "SQ 175",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "SIN",
      destinationCity: "Singapore",
      departureDate: "2026-12-23",
      departureTime: "12:35",
      arrivalTime: "17:05",
      durationMinutes: 210,
      tripType: "round-trip",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Boeing 787-10 Dreamliner",
      services: ["Hành lý 25kg", "Suất ăn 5 sao", "Wifi trên máy bay"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Economy Standard",
          price: 4350000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Hành lý ký gửi 25kg",
            "Giải trí KrisWorld 1.800+ kênh",
            "Suất ăn quốc tế & đồ uống có cồn"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Business Class 5 Sao",
          price: 13800000,
          benefits: [
            "Hành lý xách tay 2 kiện (14kg)",
            "Hành lý ký gửi 40kg",
            "Phòng chờ SilverKris Lounge đẳng cấp",
            "Thực đơn Book the Cook từ đầu bếp danh tiếng",
            "Wifi tốc độ cao miễn phí suốt hành trình"
          ]
        }
      }
    },
    {
      id: "FL008",
      airlineId: "singapore-airlines",
      flightNumber: "SQ 177",
      originCode: "SGN",
      originCity: "TP. Hồ Chí Minh",
      destinationCode: "SIN",
      destinationCity: "Singapore",
      departureDate: "2026-12-23",
      departureTime: "16:00",
      arrivalTime: "19:05",
      durationMinutes: 125,
      tripType: "one-way",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A350-900",
      services: ["Hành lý 25kg", "Suất ăn nóng", "KrisWorld"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Economy Flexi",
          price: 3650000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Hành lý ký gửi 25kg",
            "Chọn chỗ trước miễn phí",
            "Suất ăn & đồ uống phong phú"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Business Class",
          price: 11200000,
          benefits: [
            "Hành lý ký gửi 40kg",
            "Ghế giường nằm hạng thương gia A350",
            "Phòng chờ SilverKris tại Tân Sơn Nhất & Changi",
            "Hoàn / đổi vé miễn phí"
          ]
        }
      }
    },
    {
      id: "FL009",
      airlineId: "ana",
      flightNumber: "NH 898",
      originCode: "HAN",
      originCity: "Hà Nội",
      destinationCode: "NRT",
      destinationCity: "Tokyo",
      departureDate: "2026-12-24",
      departureTime: "23:55",
      arrivalTime: "07:05",
      durationMinutes: 310,
      tripType: "round-trip",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Boeing 787-9 Dreamliner",
      services: ["Hành lý 2 kiện 23kg", "Ẩm thực Nhật Bản", "Wifi"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Economy Value",
          price: 9850000,
          benefits: [
            "Hành lý xách tay 10kg",
            "2 kiện hành lý ký gửi (23kg/kiện)",
            "Suất ăn truyền thống Nhật Bản & quốc tế",
            "Màn hình giải trí HD cá nhân"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "ANA Business Staggered",
          price: 26500000,
          benefits: [
            "2 kiện hành lý ký gửi (32kg/kiện)",
            "Ghế ngả phẳng 180° lối đi riêng biệt",
            "Phòng chờ ANA Lounge tại Narita",
            "Thực đơn Kaiseki chuẩn Nhật Bản",
            "Bộ tiện ích chăm sóc da cao cấp"
          ]
        }
      }
    },
    {
      id: "FL010",
      airlineId: "vietnam-airlines",
      flightNumber: "VN 310",
      originCode: "SGN",
      originCity: "TP. Hồ Chí Minh",
      destinationCode: "NRT",
      destinationCity: "Tokyo",
      departureDate: "2026-12-25",
      departureTime: "00:30",
      arrivalTime: "08:00",
      durationMinutes: 330,
      tripType: "multi-city",
      stops: 1,
      stopLabel: "1 điểm dừng (Đà Nẵng)",
      aircraft: "Boeing 787-10 Dreamliner",
      services: ["Hành lý 46kg", "2 suất ăn nóng", "Tích dặm Lotusmiles"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Phổ thông Tiêu chuẩn",
          price: 9200000,
          benefits: [
            "Hành lý xách tay 12kg",
            "2 kiện ký gửi 23kg",
            "2 bữa ăn nóng trên chuyến bay dài",
            "Chăn gối & bộ tiện ích cá nhân"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Thương gia Quốc tế",
          price: 24900000,
          benefits: [
            "Hành lý xách tay 18kg",
            "2 kiện ký gửi 32kg",
            "Phòng chờ Bông Sen & đối tác SkyTeam",
            "Ghế giường nằm Boeing 787-10",
            "Linh hoạt dừng nhiều thành phố"
          ]
        }
      }
    },
    {
      id: "FL011",
      airlineId: "bamboo-airways",
      flightNumber: "QH 1521",
      originCode: "SGN",
      originCity: "TP. Hồ Chí Minh",
      destinationCode: "PQC",
      destinationCity: "Phú Quốc",
      departureDate: "2026-12-22",
      departureTime: "15:10",
      arrivalTime: "16:15",
      durationMinutes: 65,
      tripType: "one-way",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A320neo",
      services: ["Hành lý 20kg", "Đồ uống miễn phí"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Economy Saver",
          price: 1090000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Hành lý ký gửi 20kg",
            "Nước suối & bánh ngọt miễn phí"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Bamboo Business",
          price: 2790000,
          benefits: [
            "Hành lý xách tay 14kg",
            "Hành lý ký gửi 30kg",
            "Phòng chờ First Lounge Tân Sơn Nhất",
            "Ưu tiên lên máy bay & trả hành lý"
          ]
        }
      }
    },
    {
      id: "FL012",
      airlineId: "vietnam-airlines",
      flightNumber: "VN 1356",
      originCode: "SGN",
      originCity: "TP. Hồ Chí Minh",
      destinationCode: "CXR",
      destinationCity: "Nha Trang",
      departureDate: "2026-12-23",
      departureTime: "09:45",
      arrivalTime: "10:55",
      durationMinutes: 70,
      tripType: "multi-city",
      stops: 1,
      stopLabel: "Nhiều thành phố (qua Đà Lạt)",
      aircraft: "Airbus A321",
      services: ["Hành lý 23kg", "Đổi chặng linh hoạt", "Đồ uống"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Multi-City Phổ thông",
          price: 1450000,
          benefits: [
            "Hành lý xách tay 10kg",
            "Hành lý ký gửi 23kg",
            "Kết hợp điểm dừng Đà Lạt - Nha Trang",
            "Nước uống & khăn lạnh"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "Multi-City Thương gia",
          price: 3350000,
          benefits: [
            "Hành lý xách tay 18kg",
            "Hành lý ký gửi 32kg",
            "Phòng chờ Bông Sen các chặng",
            "Đổi ngày bay không mất phí"
          ]
        }
      }
    },
    {
      id: "FL013",
      airlineId: "vietjet-air",
      flightNumber: "VJ 782",
      originCode: "CXR",
      originCity: "Nha Trang",
      destinationCode: "HAN",
      destinationCity: "Hà Nội",
      departureDate: "2026-12-24",
      departureTime: "20:15",
      arrivalTime: "22:05",
      durationMinutes: 110,
      tripType: "round-trip",
      stops: 0,
      stopLabel: "Bay thẳng",
      aircraft: "Airbus A321neo",
      services: ["Xách tay 7kg", "Ký gửi 20kg"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Eco / Deluxe",
          price: 1290000,
          benefits: [
            "Hành lý xách tay 7kg",
            "Hành lý ký gửi 20kg",
            "Check-in trực tuyến miễn phí"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "SkyBoss",
          price: 3290000,
          benefits: [
            "Hành lý xách tay 14kg",
            "Hành lý ký gửi 30kg",
            "Suất ăn nóng & đồ uống miễn phí",
            "Phòng chờ VIP Cam Ranh"
          ]
        }
      }
    },
    {
      id: "FL014",
      airlineId: "ana",
      flightNumber: "NH 892",
      originCode: "SGN",
      originCity: "TP. Hồ Chí Minh",
      destinationCode: "NRT",
      destinationCity: "Tokyo",
      departureDate: "2026-12-26",
      departureTime: "07:00",
      arrivalTime: "15:15",
      durationMinutes: 375,
      tripType: "multi-city",
      stops: 1,
      stopLabel: "1 điểm dừng (Singapore)",
      aircraft: "Boeing 777-300ER",
      services: ["Hành lý 46kg", "Suất ăn 5 sao", "Giải trí HD"],
      fares: {
        economy: {
          name: "Hạng Phổ Thông",
          subtitle: "Economy Multi-City",
          price: 10500000,
          benefits: [
            "Hành lý xách tay 10kg",
            "2 kiện ký gửi 23kg",
            "Phục vụ bữa ăn Nhật Bản chuẩn 5 sao"
          ]
        },
        business: {
          name: "Hạng Thương Gia",
          subtitle: "The Room Business",
          price: 28900000,
          benefits: [
            "2 kiện ký gửi 32kg",
            "Khoang thương gia The Room riêng tư",
            "Phòng chờ ANA & SilverKris",
            "Wifi miễn phí toàn chặng"
          ]
        }
      }
    }
  ];

  VNA.getFlightById = function (id) {
    return VNA.FLIGHTS.find(function (f) {
      return f.id === id;
    });
  };
})(window.VNA = window.VNA || {});
