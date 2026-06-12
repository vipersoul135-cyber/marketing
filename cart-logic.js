const Cart = {
  items: JSON.parse(localStorage.getItem('sl_cart')) || [],

  save: function() {
    localStorage.setItem('sl_cart', JSON.stringify(this.items));
    App.updateCartUI();
  },

  add: function(id, name, price, icon) {
    this.addBulk(id, name, price, icon, 1);
  },

  addBulk: function(id, name, price, icon, qtyStr) {
    const qty = parseInt(qtyStr) || 1;
    if (qty < 1) return;
    
    const existing = this.items.find(i => i.id === id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({ id, name, price, icon, qty: qty });
    }
    this.save();
    App.showToast(`Added ${qty}x ${name} to cart`);
  },

  remove: function(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
    window.location.reload();
  },

  updateQty: function(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) return this.remove(id);
      this.save();
      window.location.reload();
    }
  },

  setQty: function(id, qtyStr) {
    const qty = parseInt(qtyStr);
    if (isNaN(qty) || qty < 1) return this.remove(id);
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.qty = qty;
      this.save();
      window.location.reload();
    }
  },

  clear: function() {
    this.items = [];
    this.save();
  },

  getTotalItems: function() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  },

  getTotalPrice: function() {
    return this.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }
};
