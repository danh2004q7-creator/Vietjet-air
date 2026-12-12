(function (VNA) {
  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function getParam(key, defaultVal) {
    var val = getParams().get(key);
    return val !== null ? val : (defaultVal !== undefined ? defaultVal : "");
  }

  function buildUrl(page, paramsObj) {
    var search = new URLSearchParams();
    Object.keys(paramsObj || {}).forEach(function (k) {
      var val = paramsObj[k];
      if (val !== undefined && val !== null && val !== "") {
        search.set(k, val);
      }
    });
    var qs = search.toString();
    return qs ? page + "?" + qs : page;
  }

  VNA.url = {
    getParams: getParams,
    getParam: getParam,
    buildUrl: buildUrl
  };
})(window.VNA = window.VNA || {});
