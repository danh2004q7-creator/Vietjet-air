(function (VNA) {
  function ensureContainer() {
    var container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(title, message, actionHref, actionText) {
    var container = ensureContainer();
    var toast = document.createElement("div");
    toast.className = "toast";

    var linkHtml = actionHref
      ? '<a class="toast__action" href="' + actionHref + '">' + (actionText || "Xem Giỏ Hàng →") + "</a>"
      : "";

    toast.innerHTML =
      '<div class="toast__content">' +
      '  <div class="toast__title">' + VNA.format.escapeHTML(title) + "</div>" +
      "  <div>" + VNA.format.escapeHTML(message) + "</div>" +
      linkHtml +
      "</div>" +
      '<button type="button" aria-label="Đóng thông báo" style="color:#94a3b8;font-weight:700;font-size:1.1rem;">×</button>';

    toast.querySelector("button").addEventListener("click", function () {
      toast.remove();
    });

    container.appendChild(toast);

    setTimeout(function () {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 4500);
  }

  VNA.components = VNA.components || {};
  VNA.components.showToast = showToast;
})(window.VNA = window.VNA || {});
