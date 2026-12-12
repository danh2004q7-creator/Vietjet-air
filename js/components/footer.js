(function (VNA) {
  function renderFooter() {
    var footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.className = "site-footer";
    footerEl.innerHTML =
      '<div class="container">' +
      '  <div class="footer-grid">' +
      "    <div>" +
      '      <div class="footer-brand">✈ Vietnam Airlines</div>' +
      '      <p class="footer-desc">Nền tảng đặt vé máy bay trực tuyến và tour du lịch trọn gói uy tín. Kết nối hàng trăm điểm đến trong nước và quốc tế với mức giá minh bạch.</p>' +
      "    </div>" +
      "    <div>" +
      '      <h4 class="footer-heading">Khám phá</h4>' +
      '      <ul class="footer-links">' +
      '        <li><a href="index.html">Trang chủ</a></li>' +
      '        <li><a href="flights.html">Tìm chuyến bay</a></li>' +
      '        <li><a href="tours.html">Tour du lịch</a></li>' +
      '        <li><a href="cart.html">Giỏ hàng của tôi</a></li>' +
      "      </ul>" +
      "    </div>" +
      "    <div>" +
      '      <h4 class="footer-heading">Hãng hàng không</h4>' +
      '      <ul class="footer-links">' +
      '        <li><a href="flights.html?airline=vietnam-airlines">Vietnam Airlines</a></li>' +
      '        <li><a href="flights.html?airline=vietjet-air">VietJet Air</a></li>' +
      '        <li><a href="flights.html?airline=singapore-airlines">Singapore Airlines</a></li>' +
      '        <li><a href="flights.html?airline=bamboo-airways">Bamboo Airways</a></li>' +
      "      </ul>" +
      "    </div>" +
      "    <div>" +
      '      <h4 class="footer-heading">Hỗ trợ khách hàng</h4>' +
      '      <ul class="footer-links">' +
      "        <li>Tổng đài: 1900 1100</li>" +
      "        <li>Email: support@vietnamairlines-travel.vn</li>" +
      "        <li>Giờ làm việc: 24/7</li>" +
      "      </ul>" +
      "    </div>" +
      "  </div>" +
      '  <div class="footer-bottom">' +
      "    <span>© 2026 Vietnam Airlines Travel Portal. Giao diện tĩnh HTML/CSS/JS thuần.</span>" +
      "    <span>Giá hiển thị đã bao gồm thuế &amp; phí cơ bản (VNĐ).</span>" +
      "  </div>" +
      "</div>";
  }

  VNA.components = VNA.components || {};
  VNA.components.renderFooter = renderFooter;
})(window.VNA = window.VNA || {});
