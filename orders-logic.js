const Orders = {
  API_URL: 'http://localhost:3000/api',
  all: [], // Local cache

  fetchOrders: async function() {
    const user = Auth.getCurrentUser();
    if (!user) return [];
    
    try {
      const response = await fetch(`${this.API_URL}/orders?userId=${user.id}&role=${user.role}`);
      this.all = await response.json();
      return this.all;
    } catch (err) {
      console.error('Fetch orders failed', err);
      return [];
    }
  },

  create: async function() {
    const user = Auth.getCurrentUser();
    if (!user) return false;

    const orderData = {
      userId: user.id,
      userName: user.name,
      items: [...Cart.items],
      total: Cart.getTotalPrice()
    };

    try {
      const response = await fetch(`${this.API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const data = await response.json();
      if (data.success) {
        Cart.clear();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Order creation failed', err);
      return false;
    }
  },

  updateStatus: async function(id, status) {
    try {
      const response = await fetch(`${this.API_URL}/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      return data.success;
    } catch (err) {
      console.error('Status update failed', err);
      return false;
    }
  }
};
