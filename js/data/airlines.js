(function (VNA) {
  VNA.AIRLINES = [
    {
      id: "vietnam-airlines",
      name: "Vietnam Airlines",
      code: "VN",
      logo: "assets/logos/vietnam-airlines.svg",
      tagline: "Sải cánh vươn cao"
    },
    {
      id: "vietjet-air",
      name: "VietJet Air",
      code: "VJ",
      logo: "assets/logos/vietjet-air.svg",
      tagline: "Bay là thích ngay"
    },
    {
      id: "singapore-airlines",
      name: "Singapore Airlines",
      code: "SQ",
      logo: "assets/logos/singapore-airlines.svg",
      tagline: "A Great Way to Fly"
    },
    {
      id: "bamboo-airways",
      name: "Bamboo Airways",
      code: "QH",
      logo: "assets/logos/bamboo-airways.svg",
      tagline: "Hơn cả một chuyến bay"
    },
    {
      id: "pacific-airlines",
      name: "Pacific Airlines",
      code: "BL",
      logo: "assets/logos/pacific-airlines.svg",
      tagline: "Giá rẻ mỗi ngày"
    },
    {
      id: "ana",
      name: "All Nippon Airways",
      code: "NH",
      logo: "assets/logos/ana.svg",
      tagline: "Inspiration of Japan"
    }
  ];

  VNA.AIRPORTS = [
    { code: "HAN", city: "Hà Nội", airport: "Sân bay Nội Bài" },
    { code: "SGN", city: "TP. Hồ Chí Minh", airport: "Sân bay Tân Sơn Nhất" },
    { code: "DAD", city: "Đà Nẵng", airport: "Sân bay Đà Nẵng" },
    { code: "PQC", city: "Phú Quốc", airport: "Sân bay Phú Quốc" },
    { code: "CXR", city: "Nha Trang", airport: "Sân bay Cam Ranh" },
    { code: "DLI", city: "Đà Lạt", airport: "Sân bay Liên Khương" },
    { code: "SIN", city: "Singapore", airport: "Sân bay Changi" },
    { code: "NRT", city: "Tokyo", airport: "Sân bay Narita" }
  ];

  VNA.getAirlineById = function (id) {
    return VNA.AIRLINES.find(function (a) {
      return a.id === id;
    }) || VNA.AIRLINES[0];
  };
})(window.VNA = window.VNA || {});
