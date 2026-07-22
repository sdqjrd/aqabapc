const AqabaPC = window.AqabaPC || {};

AqabaPC.cart = {
  items: JSON.parse(localStorage.getItem('aqabapc_cart') || '[]'),

  save() {
    localStorage.setItem('aqabapc_cart', JSON.stringify(this.items));
    this.updateBadge();
    this.renderPopup();
  },

  add(product) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) {
      existing.qty++;
    } else {
      this.items.push({ ...product, qty: 1 });
    }
    this.save();
    AqabaPC.toast && AqabaPC.toast(`تمت إضافة "${product.name}" للسلة`);
  },

  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
  },

  updateQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      this.remove(id);
    } else {
      this.save();
    }
  },

  total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  updateBadge() {
    const badge = document.querySelector('.cart-badge');
    if (!badge) return;
    const count = this.count();
    badge.textContent = count;
    badge.classList.toggle('show', count > 0);
  },

  renderPopup() {
    const itemsEl = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!itemsEl) return;

    if (this.items.length === 0) {
      itemsEl.innerHTML = `
        <div class="cart-empty">
          <div class="empty-icon">&#128722;</div>
          <p>سلتك فارغة</p>
        </div>`;
      if (totalEl) totalEl.textContent = '0 د.أ';
      return;
    }

    itemsEl.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <svg viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="12" fill="#1e3a5f"/>
            <text x="50" y="55" text-anchor="middle" fill="#ff6b00" font-size="28" font-weight="bold">${item.name.charAt(0)}</text>
          </svg>
        </div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span class="price">${item.price} د.أ</span>
        </div>
        <div class="cart-item-qty">
          <button onclick="AqabaPC.cart.updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="AqabaPC.cart.updateQty(${item.id}, 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="AqabaPC.cart.remove(${item.id})">&#10005;</button>
      </div>
    `).join('');

    if (totalEl) totalEl.textContent = this.total() + ' د.أ';
  },

  toggle(open) {
    const popup = document.getElementById('cartPopup');
    if (!popup) return;
    if (typeof open === 'boolean') {
      popup.classList.toggle('open', open);
    } else {
      popup.classList.toggle('open');
    }
    document.body.style.overflow = popup.classList.contains('open') ? 'hidden' : '';
    this.renderPopup();
  },

  checkout() {
    if (this.items.length === 0) return;
    const total = this.total();
    const count = this.count();
    alert(`شكراً لك!\n\nتم تأكيد طلبك بنجاح.\nعدد المنتجات: ${count}\nالمجموع: ${total} د.أ\n\nسنتواصل معك قريباً عبر الواتساب على الرقم:\n+962 78 165 7324`);
    this.items = [];
    this.save();
    this.toggle(false);
  },

  init() {
    this.updateBadge();
    this.renderPopup();
  }
};

window.AqabaPC = AqabaPC;
