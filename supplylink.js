// Main App Initialization & Routing
const App = {
  init: function() {
    console.log('SupplyLink Grocery App Initialized');
    this.updateCartUI();
    this.checkAuth();
    
    // Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('SW Registered'))
        .catch(err => console.log('SW Registration Failed', err));
    }
  },

  checkAuth: function() {
    const isLoginPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/';
    const user = Auth.getCurrentUser();

    if (!user && !isLoginPage) {
      window.location.href = 'index.html';
    } else if (user && isLoginPage) {
      window.location.href = 'dashboard.html';
    }
  },

  updateCartUI: function() {
    const counts = document.querySelectorAll('.cart-count');
    const total = Cart.getTotalItems();
    counts.forEach(el => {
      el.innerText = total > 0 ? `(${total})` : '';
    });
  },

  showToast: function(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  },

  renderProducts: function(containerId, category) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = Products[category] || [];
    container.innerHTML = list.map(p => `
      <div class="card product-card" onclick="this.classList.toggle('expanded')">
        <div class="product-content-wrapper">
          <div class="product-img">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div class="product-info">
            <h3 class="product-title">${p.name}</h3>
            <p class="product-meta">${p.unit}</p>
            <p class="product-price">₹${p.price}</p>
          </div>
          <div style="display: flex; flex-direction: column; gap: 5px; align-items: flex-end;" onclick="event.stopPropagation();">
            <div style="display: flex; align-items: center; border: 1px solid #e2e8f0; border-radius: 6px; overflow: hidden; background: #fff;">
              <input type="number" id="qty-${p.id}" value="1" min="1" style="width: 45px; border: none; text-align: center; padding: 6px 0; font-weight: 600; font-size: 0.9rem; outline: none;">
            </div>
            <button class="btn" style="padding: 6px 12px; font-size: 0.85rem; border-radius: 6px; box-shadow: none;" onclick="Cart.addBulk('${p.id}', '${p.name}', ${p.price}, '${p.icon}', document.getElementById('qty-${p.id}').value)">
              Add
            </button>
          </div>
        </div>
        <div class="product-desc">
          ${p.description || ''}
        </div>
      </div>
    `).join('');
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
