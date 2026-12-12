(function (VNA) {
  /**
   * Định dạng tiền tệ VNĐ (ví dụ: 1.850.000 ₫)
   */
  function formatCurrency(amount) {
    var num = Number(amount) || 0;
    return num.toLocaleString("vi-VN") + " ₫";
  }

  /**
   * Định dạng ngày YYYY-MM-DD -> DD/MM/YYYY
   */
  function formatDateVN(isoDate) {
    if (!isoDate) return "";
    var parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  /**
   * Định dạng thời lượng phút -> "2g 10p"
   */
  function formatDuration(minutes) {
    var mins = Number(minutes) || 0;
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    if (h === 0) return m + "p";
    if (m === 0) return h + "g";
    return h + "g " + m + "p";
  }

  /**
   * Kiểm tra giờ HH:MM có thuộc khung giờ (vd: "06-12") hay không
   */
  function isTimeInBucket(timeStr, bucket) {
    if (!timeStr || !bucket) return false;
    var hour = parseInt(timeStr.split(":")[0], 10);
    switch (bucket) {
      case "00-06":
        return hour >= 0 && hour < 6;
      case "06-12":
        return hour >= 6 && hour < 12;
      case "12-18":
        return hour >= 12 && hour < 18;
      case "18-24":
        return hour >= 18 && hour < 24;
      default:
        return true;
    }
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  VNA.format = {
    currency: formatCurrency,
    dateVN: formatDateVN,
    duration: formatDuration,
    isTimeInBucket: isTimeInBucket,
    escapeHTML: escapeHTML
  };
})(window.VNA = window.VNA || {});
