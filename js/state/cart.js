(function (VNA) {
  var CART_KEY = "vna_cart";

  function getItems() {
    var items = VNA.storage.getJSON(CART_KEY, []);
    return Array.isArray(items) ? items : [];
  }

  function saveItems(items) {
    VNA.storage.setJSON(CART_KEY, items);
    window.dispatchEvent(new CustomEvent("vna:cart-updated", { detail: { items: items } }));
  }

  function addItem(newItem) {
    var items = getItems();
    var existingIndex = items.findIndex(function (item) {
      return item.cartItemId === newItem.cartItemId;
    });
    if (existingIndex >= 0) {
      items[existingIndex].quantity += Number(newItem.quantity) || 1;
    } else {
      items.push({
        cartItemId: newItem.cartItemId,
        type: newItem.type,
        itemId: newItem.itemId,
        title: newItem.title,
        subtitle: newItem.subtitle,
        departureDate: newItem.departureDate,
        unitPrice: Number(newItem.unitPrice) || 0,
        quantity: Number(newItem.quantity) || 1,
        meta: newItem.meta || {}
      });
    }
    saveItems(items);
    return items;
  }

  function updateQuantity(cartItemId, quantity) {
    var qty = parseInt(quantity, 10);
    var items = getItems();
    if (isNaN(qty) || qty <= 0) {
      return removeItem(cartItemId);
    }
    items = items.map(function (item) {
      if (item.cartItemId === cartItemId) {
        item.quantity = qty;
      }
      return item;
    });
    saveItems(items);
    return items;
  }

  function removeItem(cartItemId) {
    var items = getItems().filter(function (item) {
      return item.cartItemId !== cartItemId;
    });
    saveItems(items);
    return items;
  }

  function clear() {
    saveItems([]);
  }

  function getTotalCount() {
    return getItems().reduce(function (sum, item) {
      return sum + (Number(item.quantity) || 0);
    }, 0);
  }

  function getTotalAmount() {
    return getItems().reduce(function (sum, item) {
      return sum + (Number(item.unitPrice) || 0) * (Number(item.quantity) || 0);
    }, 0);
  }

  VNA.cart = {
    getItems: getItems,
    addItem: addItem,
    updateQuantity: updateQuantity,
    removeItem: removeItem,
    clear: clear,
    getTotalCount: getTotalCount,
    getTotalAmount: getTotalAmount
  };
})(window.VNA = window.VNA || {});
