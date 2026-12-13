(function (VNA) {
  VNA.TOURS = [
    {
      id: "TR001",
      title: "Khám Phá Đà Nẵng – Bà Nà Hills – Phố Cổ Hội An",
      thumbnail: "assets/images/tours/danang.svg",
      travelAgency: "Vietnam Airlines Holidays",
      airlineId: "vietnam-airlines",
      aircraft: "Airbus A321neo",
      originCity: "Hà Nội",
      destinationCity: "Đà Nẵng",
      departureDate: "2026-12-22",
      departureTime: "07:15",
      flightDuration: "1g 20p",
      durationLabel: "4 Ngày 3 Đêm",
      daysCount: 4,
      nightsCount: 3,
      price: 2220000,
      featured: true,
      services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Cáp treo Bà Nà", "Hướng dẫn viên", "Bữa ăn theo tour"],
      itinerary: [
        {
          day: 1,
          title: "Hà Nội – Đà Nẵng – Bán đảo Sơn Trà – Hội An",
          activities: [
            "07:15: Khởi hành trên chuyến bay Vietnam Airlines từ sân bay Nội Bài đi Đà Nẵng.",
            "09:30: Tham quan Chùa Linh Ứng – Bãi Bụt, chiêm ngưỡng tượng Phật Quan Thế Âm.",
            "15:00: Dạo bước Phố cổ Hội An, tham quan Chùa Cầu Nhật Bản và thả hoa đăng trên sông Hoài."
          ]
        },
        {
          day: 2,
          title: "Khu du lịch Bà Nà Hills – Cầu Vàng – Fantasy Park",
          activities: [
            "08:00: Di chuyển đến chân núi Bà Nà, trải nghiệm tuyến cáp treo đạt 4 kỷ lục thế giới.",
            "10:00: Check-in Cầu Vàng, Vườn Hoa Le Jardin d'Amour và Làng Pháp cổ kính.",
            "12:00: Thưởng thức buffet trưa 100+ món tại nhà hàng 4 sao trên đỉnh núi Chúa.",
            "16:30: Trở về trung tâm Đà Nẵng, tự do tắm biển Mỹ Khê."
          ]
        },
        {
          day: 3,
          title: "Ngũ Hành Sơn – Làng đá Non Nước – Du thuyền sông Hàn",
          activities: [
            "08:30: Khám phá danh thắng Ngũ Hành Sơn và động Huyền Không.",
            "14:00: Tự do mua sắm đặc sản miền Trung tại chợ Hàn.",
            "19:30: Ngắm Cầu Rồng phun lửa/nước và du thuyền sông Hàn về đêm."
          ]
        },
        {
          day: 4,
          title: "Biển Mỹ Khê – Tiễn sân bay về Hà Nội",
          activities: [
            "07:00: Dùng điểm tâm sáng tại khách sạn, tự do dạo biển.",
            "11:00: Trả phòng, xe đưa đoàn ra sân bay Đà Nẵng đáp chuyến bay về Hà Nội."
          ]
        }
      ]
    },
    {
      id: "TR002",
      title: "Nghỉ Dưỡng Phú Quốc – Grand World – Cáp Treo Hòn Thơm",
      thumbnail: "assets/images/tours/phuquoc.svg",
      travelAgency: "Vietravel",
      airlineId: "vietjet-air",
      aircraft: "Airbus A321",
      originCity: "Hà Nội",
      destinationCity: "Phú Quốc",
      departureDate: "2026-12-23",
      departureTime: "10:20",
      flightDuration: "2g 10p",
      durationLabel: "3 Ngày 2 Đêm",
      daysCount: 3,
      nightsCount: 2,
      price: 4990000,
      featured: true,
      services: ["Vé máy bay khứ hồi", "Resort 4 sao", "Cáp treo Hòn Thơm", "Xe đưa đón"],
      itinerary: [
        {
          day: 1,
          title: "Hà Nội – Đảo Ngọc Phú Quốc – Grand World",
          activities: [
            "10:20: Bay thẳng VietJet Air đến sân bay quốc tế Phú Quốc.",
            "14:00: Nhận phòng resort ven biển Bãi Trường, tự do tắm biển.",
            "18:00: Tham quan Thành phố không ngủ Grand World, xem show Tinh Hoa Việt Nam."
          ]
        },
        {
          day: 2,
          title: "Cáp treo vượt biển Hòn Thơm – Công viên nước Aquatopia",
          activities: [
            "08:30: Trải nghiệm cáp treo 3 dây vượt biển dài nhất thế giới tới đảo Hòn Thơm.",
            "11:30: Vui chơi thỏa thích tại công viên nước Aquatopia và lặn ngắm san hô.",
            "17:30: Ngắm hoàng hôn tại Sunset Sanato / Cầu Hôn Kiss Bridge."
          ]
        },
        {
          day: 3,
          title: "Chùa Hộ Quốc – Cơ sở ngọc trai – Bay về Hà Nội",
          activities: [
            "08:00: Viếng Thiền viện Trúc Lâm Hộ Quốc hướng biển.",
            "11:00: Mua sắm đặc sản nước mắm, tiêu Phú Quốc và ra sân bay làm thủ tục về Hà Nội."
          ]
        }
      ]
    },
    {
      id: "TR003",
      title: "Du Thuyền Vịnh Hạ Long 5 Sao – Hang Sửng Sốt – Đảo Ti Tốp",
      thumbnail: "assets/images/tours/halong.svg",
      travelAgency: "Saigontourist",
      airlineId: "vietnam-airlines",
      aircraft: "Airbus A350-900",
      originCity: "TP. Hồ Chí Minh",
      destinationCity: "Hạ Long (qua Nội Bài)",
      departureDate: "2026-12-24",
      departureTime: "08:00",
      flightDuration: "2g 05p",
      durationLabel: "3 Ngày 2 Đêm",
      daysCount: 3,
      nightsCount: 2,
      price: 6890000,
      featured: true,
      services: ["Vé máy bay Vietnam Airlines", "Du thuyền 5 sao", "Chèo Kayak", "Full 6 bữa ăn"],
      itinerary: [
        {
          day: 1,
          title: "TP.HCM – Hà Nội – Vịnh Hạ Long – Ngủ đêm trên Du thuyền",
          activities: [
            "08:00: Bay Vietnam Airlines từ Tân Sơn Nhất ra Nội Bài, xe limousine đưa ra cảng Tuần Châu.",
            "12:30: Lên du thuyền 5 sao, thưởng thức bữa trưa hải sản khi tàu len lỏi giữa hàng ngàn đảo đá.",
            "15:30: Chèo thuyền kayak khám phá Hang Luồn và tắm biển tại Đảo Ti Tốp."
          ]
        },
        {
          day: 2,
          title: "Hang Sửng Sốt – Làng chài Vung Viêng – Phố cổ Hạ Long",
          activities: [
            "06:30: Tập Thái Cực Quyền trên sundeck đón bình minh trên vịnh.",
            "08:00: Tham quan Hang Sửng Sốt – hang động đẹp bậc nhất Vịnh Hạ Long.",
            "14:00: Nhận phòng khách sạn trung tâm Bãi Cháy, trải nghiệm cáp treo Nữ Hoàng."
          ]
        },
        {
          day: 3,
          title: "Bảo tàng Quảng Ninh – Bay về TP. Hồ Chí Minh",
          activities: [
            "08:30: Check-in Bảo tàng Quảng Ninh và chợ hải sản Hạ Long.",
            "14:00: Di chuyển về Nội Bài đáp chuyến bay chiều về TP.HCM."
          ]
        }
      ]
    },
    {
      id: "TR004",
      title: "Đà Lạt Săn Mây – Thung Lũng Tình Yêu – Langbiang",
      thumbnail: "assets/images/tours/dalat.svg",
      travelAgency: "Vietnam Airlines Holidays",
      airlineId: "bamboo-airways",
      aircraft: "Airbus A320neo",
      originCity: "Hà Nội",
      destinationCity: "Đà Lạt",
      departureDate: "2026-12-21",
      departureTime: "06:40",
      flightDuration: "1g 50p",
      durationLabel: "3 Ngày 2 Đêm",
      daysCount: 3,
      nightsCount: 2,
      price: 4290000,
      featured: true,
      services: ["Vé máy bay khứ hồi", "Khách sạn trung tâm", "Xe Jeep Langbiang", "Hướng dẫn viên"],
      itinerary: [
        {
          day: 1,
          title: "Hà Nội – Đà Lạt – Quảng trường Lâm Viên – Hồ Xuân Hương",
          activities: [
            "06:40: Khởi hành đi sân bay Liên Khương cùng Bamboo Airways.",
            "11:00: Tham quan Dinh Bảo Đại và Ga Đà Lạt cổ kính.",
            "19:00: Dạo chợ đêm Đà Lạt, thưởng thức sữa đậu nành nóng & lẩu gà lá é."
          ]
        },
        {
          day: 2,
          title: "Đồi chè Cầu Đất – Săn mây – Đỉnh Langbiang",
          activities: [
            "05:30: Săn mây bình minh tại Cầu gỗ Đồi chè Cầu Đất.",
            "10:00: Tham quan Vườn hoa Cẩm Tú Cầu và Thung Lũng Tình Yêu.",
            "15:00: Chinh phục đỉnh Radar núi Langbiang bằng xe Jeep."
          ]
        },
        {
          day: 3,
          title: "Thiền viện Trúc Lâm – Hồ Tuyền Lâm – Bay về Hà Nội",
          activities: [
            "08:30: Viếng Thiền viện Trúc Lâm bên hồ Tuyền Lâm thơ mộng.",
            "13:30: Mua đặc sản mứt dâu, atiso và ra sân bay về Hà Nội."
          ]
        }
      ]
    },
    {
      id: "TR005",
      title: "Nha Trang Biển Xanh – VinWonders – Tour 3 Đảo Hòn Mun",
      thumbnail: "assets/images/tours/nhatrang.svg",
      travelAgency: "Fiditour",
      airlineId: "pacific-airlines",
      aircraft: "Airbus A320",
      originCity: "TP. Hồ Chí Minh",
      destinationCity: "Nha Trang",
      departureDate: "2026-12-23",
      departureTime: "13:15",
      flightDuration: "1g 10p",
      durationLabel: "3 Ngày 2 Đêm",
      daysCount: 3,
      nightsCount: 2,
      price: 3890000,
      featured: true,
      services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Vé VinWonders", "Cano 3 đảo"],
      itinerary: [
        {
          day: 1,
          title: "TP.HCM – Nha Trang – Tháp Bà Ponagar – Tắm bùn khoáng",
          activities: [
            "13:15: Đáp chuyến bay Pacific Airlines tới sân bay Cam Ranh.",
            "15:30: Tham quan Tháp Bà Ponagar và thư giãn tắm bùn khoáng nóng I-Resort."
          ]
        },
        {
          day: 2,
          title: "Du ngoạn 3 đảo Hòn Mun – Bãi Tranh – VinWonders Nha Trang",
          activities: [
            "08:30: Lên cano cao tốc tham quan khu bảo tồn biển Hòn Mun, lặn ngắm san hô.",
            "14:00: Vui chơi tại VinWonders trên đảo Hòn Tre và xem Tata Show buổi tối."
          ]
        },
        {
          day: 3,
          title: "Chợ Đầm – Viện Hải Dương Học – Bay về TP.HCM",
          activities: [
            "08:30: Khám phá Viện Hải Dương Học Nha Trang và mua sắm tại Chợ Đầm.",
            "13:00: Xe đưa ra sân bay Cam Ranh bay về TP.HCM."
          ]
        }
      ]
    },
    {
      id: "TR006",
      title: "Sapa Mùa Sương Mù – Bản Cát Cát – Đỉnh Fansipan 3.143m",
      thumbnail: "assets/images/tours/sapa.svg",
      travelAgency: "Vietnam Airlines Holidays",
      airlineId: "vietnam-airlines",
      aircraft: "Boeing 787-9 Dreamliner",
      originCity: "TP. Hồ Chí Minh",
      destinationCity: "Sapa (qua Hà Nội)",
      departureDate: "2026-12-25",
      departureTime: "09:00",
      flightDuration: "2g 05p",
      durationLabel: "4 Ngày 3 Đêm",
      daysCount: 4,
      nightsCount: 3,
      price: 7250000,
      featured: true,
      services: ["Vé máy bay Boeing 787", "Xe cabin đôi lên Sapa", "Cáp treo Fansipan", "Khách sạn 4 sao"],
      itinerary: [
        {
          day: 1,
          title: "TP.HCM – Hà Nội – Sapa – Nhà thờ Đá",
          activities: [
            "09:00: Bay Boeing 787 từ TP.HCM ra Hà Nội, xe cao tốc đưa thẳng lên thị trấn Sapa.",
            "17:00: Nhận phòng khách sạn view thung lũng Mường Hoa, dạo chợ đêm Sapa."
          ]
        },
        {
          day: 2,
          title: "Chinh phục Nóc nhà Đông Dương – Đỉnh Fansipan",
          activities: [
            "08:00: Trải nghiệm tàu hỏa leo núi Mường Hoa & cáp treo Fansipan chạm cột mốc 3.143m.",
            "15:00: Thăm bản Cát Cát, tìm hiểu văn hóa dệt thổ cẩm của người H'Mông."
          ]
        },
        {
          day: 3,
          title: "Đèo Ô Quy Hồ – Cầu Kính Rồng Mây – Thác Bạc",
          activities: [
            "08:30: Tham quan Thác Bạc và chinh phục Cầu Kính Rồng Mây trên đèo Ô Quy Hồ.",
            "14:00: Khởi hành về lại Hà Nội nghỉ đêm."
          ]
        },
        {
          day: 4,
          title: "Hồ Hoàn Kiếm – Văn Miếu – Bay về TP.HCM",
          activities: [
            "08:30: Tham quan Văn Miếu Quốc Tử Giám, thưởng thức phở Hà Nội.",
            "15:00: Ra sân bay Nội Bài đáp chuyến bay về TP.HCM."
          ]
        }
      ]
    },
    {
      id: "TR007",
      title: "Singapore Đảo Quốc Sư Tử – Gardens by the Bay – Sentosa",
      thumbnail: "assets/images/tours/singapore.svg",
      travelAgency: "BenThanh Tourist",
      airlineId: "singapore-airlines",
      aircraft: "Boeing 787-10 Dreamliner",
      originCity: "Hà Nội",
      destinationCity: "Singapore",
      departureDate: "2026-12-23",
      departureTime: "12:35",
      flightDuration: "3g 30p",
      durationLabel: "4 Ngày 3 Đêm",
      daysCount: 4,
      nightsCount: 3,
      price: 12990000,
      featured: true,
      services: ["Vé Singapore Airlines 5*", "Khách sạn 4 sao trung tâm", "Vé Gardens by the Bay", "Bảo hiểm quốc tế"],
      itinerary: [
        {
          day: 1,
          title: "Hà Nội – Singapore – Jewel Changi",
          activities: [
            "12:35: Bay thẳng Singapore Airlines đến sân bay Changi.",
            "17:30: Chiêm ngưỡng thác nước Rain Vortex tại Jewel Changi và nhận phòng khách sạn."
          ]
        },
        {
          day: 2,
          title: "Công viên Sư Tử Biển – Gardens by the Bay – Marina Bay Sands",
          activities: [
            "08:30: Check-in Merlion Park, Nhà hát Esplanade.",
            "14:00: Tham quan khu vườn sinh thái Gardens by the Bay (Cloud Forest & Flower Dome).",
            "19:30: Thưởng thức nhạc nước Spectra Light & Water Show tại vịnh Marina."
          ]
        },
        {
          day: 3,
          title: "Đảo Sentosa – Universal Studios – Thủy cung S.E.A Aquarium",
          activities: [
            "09:00: Khám phá đảo giải trí Sentosa, chụp ảnh tại quả cầu Universal Studios.",
            "14:00: Tham quan thủy cung S.E.A Aquarium lớn hàng đầu châu Á."
          ]
        },
        {
          day: 4,
          title: "Mua sắm Orchard Road – Bay về Hà Nội",
          activities: [
            "09:00: Tự do mua sắm tại thiên đường Orchard Road hoặc Chinatown.",
            "15:00: Ra sân bay Changi làm thủ tục bay về Hà Nội."
          ]
        }
      ]
    },
    {
      id: "TR008",
      title: "Nhật Bản Cung Đường Vàng: Tokyo – Núi Phú Sĩ – Kyoto – Osaka",
      thumbnail: "assets/images/tours/tokyo.svg",
      travelAgency: "Vietnam Airlines Holidays",
      airlineId: "ana",
      aircraft: "Boeing 787-9 Dreamliner",
      originCity: "Hà Nội",
      destinationCity: "Tokyo",
      departureDate: "2026-12-24",
      departureTime: "23:55",
      flightDuration: "5g 10p",
      durationLabel: "5 Ngày 4 Đêm",
      daysCount: 5,
      nightsCount: 4,
      price: 26900000,
      featured: true,
      services: ["Vé ANA 5 sao", "Tàu Shinkansen", "Visa Nhật Bản", "Khách sạn 4 sao", "Tặng bữa bò Kobe"],
      itinerary: [
        {
          day: 1,
          title: "Hà Nội – Tokyo Narita (Nghỉ đêm trên máy bay)",
          activities: [
            "23:55: Đáp chuyến bay đêm 5 sao của All Nippon Airways (ANA) đi Tokyo."
          ]
        },
        {
          day: 2,
          title: "Chùa Asakusa – Tháp Tokyo Skytree – Akihabara",
          activities: [
            "07:05: Hạ cánh sân bay Narita, tham quan Chùa cổ Asakusa Sensoji & phố Nakamise.",
            "14:00: Chụp ảnh tháp Tokyo Skytree và tự do mua sắm tại phố điện tử Akihabara."
          ]
        },
        {
          day: 3,
          title: "Núi Phú Sĩ – Làng cổ Oshino Hakkai – Tắm Onsen",
          activities: [
            "08:30: Tham quan trạm 5 Núi Phú Sĩ (tùy điều kiện thời tiết) và làng cổ Oshino Hakkai.",
            "18:00: Thư giãn tắm suối khoáng nóng Onsen truyền thống & mặc Yukata."
          ]
        },
        {
          day: 4,
          title: "Trải nghiệm tàu Shinkansen – Cố đô Kyoto – Osaka",
          activities: [
            "08:30: Trải nghiệm tàu siêu tốc Shinkansen tới Kyoto, tham quan Chùa Vàng Kinkakuji.",
            "16:00: Di chuyển về Osaka, dạo phố ẩm thực Dotonbori."
          ]
        },
        {
          day: 5,
          title: "Lâu đài Osaka – Bay về Việt Nam",
          activities: [
            "08:30: Tham quan Lâu đài Osaka nổi tiếng và mua sắm tại Aeon Mall.",
            "16:00: Ra sân bay đáp chuyến bay ANA trở về Việt Nam."
          ]
        }
      ]
    },
    {
      id: "TR009",
      title: "Hành Trình Di Sản Miền Trung: Huế – Kinh Thành – Sông Hương",
      thumbnail: "assets/images/tours/hue.svg",
      travelAgency: "Saigontourist",
      airlineId: "vietnam-airlines",
      aircraft: "Airbus A321",
      originCity: "TP. Hồ Chí Minh",
      destinationCity: "Huế",
      departureDate: "2026-12-26",
      departureTime: "15:40",
      flightDuration: "1g 25p",
      durationLabel: "3 Ngày 2 Đêm",
      daysCount: 3,
      nightsCount: 2,
      price: 4590000,
      featured: false,
      services: ["Vé máy bay Vietnam Airlines", "Khách sạn 4 sao", "Ca Huế sông Hương", "Cơm cung đình"],
      itinerary: [
        {
          day: 1,
          title: "TP.HCM – Phú Bài – Chùa Thiên Mụ – Ca Huế sông Hương",
          activities: [
            "15:40: Khởi hành đi Huế trên chuyến bay Vietnam Airlines.",
            "19:30: Nghe ca Huế trên thuyền rồng sông Hương lung linh."
          ]
        },
        {
          day: 2,
          title: "Đại Nội Kinh Thành Huế – Lăng Khải Định – Làng Hương Thủy Xuân",
          activities: [
            "08:00: Tham quan Hoàng Thành Huế – Ngọ Môn – Điện Thái Hòa.",
            "14:00: Chiêm ngưỡng kiến trúc giao thoa Á-Âu tại Lăng Khải Định và chụp ảnh tại Làng Hương."
          ]
        },
        {
          day: 3,
          title: "Chợ Đông Ba – Bay về TP. Hồ Chí Minh",
          activities: [
            "08:30: Thưởng thức bún bò Huế chính gốc và mua mè xửng tại Chợ Đông Ba.",
            "13:30: Di chuyển ra sân bay Phú Bài bay về TP.HCM."
          ]
        }
      ]
    },
    {
      id: "TR010",
      title: "Hành Hương & Nghỉ Dưỡng Côn Đảo – Biển Đầm Trầu",
      thumbnail: "assets/images/tours/condao.svg",
      travelAgency: "Vietravel",
      airlineId: "bamboo-airways",
      aircraft: "Airbus A319",
      originCity: "Hà Nội",
      destinationCity: "Côn Đảo",
      departureDate: "2026-12-27",
      departureTime: "04:50",
      flightDuration: "2g 15p",
      durationLabel: "3 Ngày 2 Đêm",
      daysCount: 3,
      nightsCount: 2,
      price: 8450000,
      featured: false,
      services: ["Vé bay thẳng Côn Đảo", "Resort sát biển", "Xe đưa đón", "Hướng dẫn viên"],
      itinerary: [
        {
          day: 1,
          title: "Hà Nội – Côn Đảo – Bảo tàng Côn Đảo – Nghĩa trang Hàng Dương",
          activities: [
            "04:50: Đáp chuyến bay sáng sớm đi Côn Đảo.",
            "14:00: Tham quan hệ thống di tích Nhà tù Côn Đảo và viếng Nghĩa trang Hàng Dương."
          ]
        },
        {
          day: 2,
          title: "Miếu Bà Phi Yến – Bãi Đầm Trầu – Chùa Núi Một",
          activities: [
            "08:30: Thăm Chùa Núi Một ngắm toàn cảnh vịnh Côn Sơn.",
            "15:00: Tắm biển tại Bãi Đầm Trầu và ngắm máy bay hạ cánh sát bờ biển."
          ]
        },
        {
          day: 3,
          title: "Chợ Côn Đảo – Bay về Hà Nội",
          activities: [
            "08:00: Tự do mua sắm đặc sản hạt bàng Côn Đảo và bay về Hà Nội."
          ]
        }
      ]
    }
  ];

  VNA.getTourById = function (id) {
    return VNA.TOURS.find(function (t) {
      return t.id === id;
    });
  };
})(window.VNA = window.VNA || {});
