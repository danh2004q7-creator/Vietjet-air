(function (VNA) {
  function getJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function setJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  VNA.storage = {
    getJSON: getJSON,
    setJSON: setJSON
  };
})(window.VNA = window.VNA || {});
