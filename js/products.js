const AqabaPC = window.AqabaPC || {};

AqabaPC.products = [
  {
    id: 1,
    name: 'HP Pavilion 15 Laptop',
    category: 'لابتوبات',
    price: 499,
    badge: 'الأكثر مبيعاً',
    desc: 'معالج Core i5 الجيل الثاني عشر، 8GB RAM، 512GB SSD',
    icon: 'laptop'
  },
  {
    id: 2,
    name: 'Lenovo IdeaPad 3',
    category: 'لابتوبات',
    price: 389,
    badge: '',
    desc: 'معالج Ryzen 5، 8GB RAM، 256GB SSD، شاشة 15.6 بوصة',
    icon: 'laptop'
  },
  {
    id: 3,
    name: 'ASUS VivoBook 14',
    category: 'لابتوبات',
    price: 449,
    badge: 'جديد',
    desc: 'معالج Core i7، 16GB RAM، 512GB SSD، شاشة Full HD',
    icon: 'laptop'
  },
  {
    id: 4,
    name: 'Dell OptiPlex Desktop',
    category: 'أجهزة مكتبية',
    price: 299,
    badge: '',
    desc: 'معالج Core i5 الجيل العاشر، 8GB RAM، 256GB SSD',
    icon: 'desktop'
  },
  {
    id: 5,
    name: 'HP ProDesk 400',
    category: 'أجهزة مكتبية',
    price: 349,
    badge: '',
    desc: 'معالج Core i5، 8GB RAM، 500GB HDD، مناسب للمكاتب',
    icon: 'desktop'
  },
  {
    id: 6,
    name: 'Samsung 24" Monitor',
    category: 'شاشات',
    price: 129,
    badge: '',
    desc: 'شاشة FHD IPS، زاوية رؤية واسعة، تصميم رفيع',
    icon: 'monitor'
  },
  {
    id: 7,
    name: 'LG 27" Gaming Monitor',
    category: 'شاشات',
    price: 219,
    badge: 'جيمنج',
    desc: 'شاشة QHD، معدل تحديث 165Hz، وقت استجابة 1ms',
    icon: 'monitor'
  },
  {
    id: 8,
    name: 'Logitech G Pro Headset',
    category: 'اكسسوارات',
    price: 79,
    badge: '',
    desc: 'سماعة احترافية للألعاب، صوت محيطي 7.1',
    icon: 'headset'
  },
  {
    id: 9,
    name: 'Logitech M185 Mouse',
    category: 'اكسسوارات',
    price: 25,
    badge: '',
    desc: 'ماوس لاسلكي مريح، اتصال USB، بطارية تدوم سنة',
    icon: 'mouse'
  },
  {
    id: 10,
    name: 'Redragon Mech Keyboard',
    category: 'اكسسوارات',
    price: 59,
    badge: 'رخيص',
    desc: 'كيبورد ميكانيكي RGB، مفاتيح Cherry MX، مناسب للألعاب',
    icon: 'keyboard'
  },
  {
    id: 11,
    name: 'Kingston SSD 500GB',
    category: 'اكسسوارات',
    price: 45,
    badge: '',
    disc: 'قرص SSD فائق السرعة، واجهة NVMe، سرعة قراءة 3500MB/s',
    icon: 'ssd'
  },
  {
    id: 12,
    name: 'Logitech C920 Webcam',
    category: 'اكسسوارات',
    price: 89,
    badge: '',
    desc: 'كاميرا ويب Full HD، ميكروفون مزدوج، مناسبة للندوات',
    icon: 'webcam'
  }
];

AqabaPC.productSVGs = {
  laptop: `<svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="15" width="140" height="95" rx="8" fill="#1e3a5f" stroke="#2563eb" stroke-width="2"/>
    <rect x="40" y="25" width="120" height="75" rx="4" fill="#0d1b2a"/>
    <rect x="55" y="35" width="90" height="55" rx="2" fill="#111827"/>
    <circle cx="100" cy="62" r="15" fill="none" stroke="#ff6b00" stroke-width="1.5" opacity="0.5"/>
    <text x="100" y="68" text-anchor="middle" fill="#ff6b00" font-size="14" font-weight="bold" font-family="Cairo">PC</text>
    <rect x="20" y="112" width="160" height="8" rx="4" fill="#1e3a5f" stroke="#2563eb" stroke-width="1"/>
    <rect x="70" y="114" width="60" height="4" rx="2" fill="#2563eb" opacity="0.3"/>
    <rect x="85" y="120" width="30" height="3" rx="1.5" fill="#ff6b00" opacity="0.6"/>
  </svg>`,
  desktop: `<svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="50" y="10" width="100" height="80" rx="6" fill="#1e3a5f" stroke="#2563eb" stroke-width="2"/>
    <rect x="58" y="18" width="84" height="64" rx="3" fill="#0d1b2a"/>
    <circle cx="100" cy="50" r="18" fill="none" stroke="#ff6b00" stroke-width="1.5" opacity="0.4"/>
    <text x="100" y="56" text-anchor="middle" fill="#ff6b00" font-size="16" font-weight="bold" font-family="Cairo">CPU</text>
    <rect x="85" y="92" width="30" height="6" rx="3" fill="#1e3a5f"/>
    <rect x="40" y="100" width="120" height="60" rx="6" fill="#111827" stroke="#1e3a5f" stroke-width="2"/>
    <circle cx="100" cy="125" r="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>
    <circle cx="100" cy="125" r="3" fill="#ff6b00"/>
    <rect x="55" y="140" width="20" height="6" rx="3" fill="#1e3a5f"/>
    <rect x="80" y="140" width="20" height="6" rx="3" fill="#1e3a5f"/>
    <rect x="105" y="140" width="40" height="6" rx="3" fill="#2563eb" opacity="0.3"/>
  </svg>`,
  monitor: `<svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="15" width="160" height="100" rx="8" fill="#1e3a5f" stroke="#2563eb" stroke-width="2"/>
    <rect x="30" y="25" width="140" height="80" rx="4" fill="#0d1b2a"/>
    <rect x="40" y="35" width="120" height="60" rx="2" fill="#111827"/>
    <path d="M70 65 L90 45 L110 60 L130 40" stroke="#ff6b00" stroke-width="2" fill="none" opacity="0.6"/>
    <circle cx="100" cy="120" r="4" fill="#2563eb" opacity="0.5"/>
    <rect x="90" y="118" width="20" height="8" rx="2" fill="#1e3a5f"/>
    <rect x="75" y="128" width="50" height="6" rx="3" fill="#1e3a5f" stroke="#2563eb" stroke-width="1"/>
    <text x="100" cy="55" y="60" text-anchor="middle" fill="#ff6b00" font-size="10" font-family="Cairo">24"</text>
  </svg>`,
  headset: `<svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 100 Q60 40 100 30 Q140 40 140 100" stroke="#2563eb" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="45" y="85" width="30" height="50" rx="10" fill="#1e3a5f" stroke="#ff6b00" stroke-width="2"/>
    <rect x="125" y="85" width="30" height="50" rx="10" fill="#1e3a5f" stroke="#ff6b00" stroke-width="2"/>
    <circle cx="60" cy="110" r="8" fill="#0d1b2a" stroke="#ff6b00" stroke-width="1" opacity="0.5"/>
    <circle cx="140" cy="110" r="8" fill="#0d1b2a" stroke="#ff6b00" stroke-width="1" opacity="0.5"/>
    <circle cx="60" cy="110" r="4" fill="#ff6b00" opacity="0.3"/>
    <circle cx="140" cy="110" r="4" fill="#ff6b00" opacity="0.3"/>
    <path d="M40 140 Q35 155 45 160" stroke="#2563eb" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`,
  mouse: `<svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="100" rx="40" ry="55" fill="#1e3a5f" stroke="#2563eb" stroke-width="2"/>
    <ellipse cx="100" cy="95" rx="35" ry="50" fill="#111827"/>
    <line x1="100" y1="50" x2="100" y2="85" stroke="#2563eb" stroke-width="1.5" opacity="0.5"/>
    <rect x="92" y="55" width="16" height="25" rx="8" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1.5"/>
    <circle cx="100" cy="65" r="3" fill="#ff6b00" opacity="0.6"/>
    <ellipse cx="100" cy="145" rx="20" ry="3" fill="#2563eb" opacity="0.15"/>
    <path d="M65 80 Q60 95 65 115" stroke="#2563eb" stroke-width="1" fill="none" opacity="0.3"/>
    <path d="M135 80 Q140 95 135 115" stroke="#2563eb" stroke-width="1" fill="none" opacity="0.3"/>
  </svg>`,
  keyboard: `<svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="45" width="170" height="70" rx="8" fill="#111827" stroke="#1e3a5f" stroke-width="2"/>
    <rect x="25" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.8"/>
    <rect x="42" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.6"/>
    <rect x="59" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.5"/>
    <rect x="76" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.7"/>
    <rect x="93" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.9"/>
    <rect x="110" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.4"/>
    <rect x="127" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.6"/>
    <rect x="144" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.8"/>
    <rect x="161" y="55" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.5"/>
    <rect x="25" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.5"/>
    <rect x="42" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.7"/>
    <rect x="59" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.6"/>
    <rect x="76" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.8"/>
    <rect x="93" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.4"/>
    <rect x="110" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.6"/>
    <rect x="127" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.9"/>
    <rect x="144" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.5"/>
    <rect x="161" y="72" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#2563eb" stroke-width="1" opacity="0.7"/>
    <rect x="55" y="89" width="90" height="12" rx="2" fill="#1e3a5f" stroke="#ff6b00" stroke-width="1" opacity="0.6"/>
    <rect x="35" y="106" width="130" height="4" rx="2" fill="#2563eb" opacity="0.15"/>
  </svg>`,
  ssd: `<svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="30" width="120" height="120" rx="12" fill="#111827" stroke="#1e3a5f" stroke-width="2"/>
    <rect x="50" y="40" width="100" height="60" rx="6" fill="#1e3a5f"/>
    <rect x="58" y="48" width="84" height="44" rx="3" fill="#0d1b2a"/>
    <circle cx="100" cy="70" r="12" fill="none" stroke="#ff6b00" stroke-width="1.5" opacity="0.5"/>
    <text x="100" y="75" text-anchor="middle" fill="#ff6b00" font-size="10" font-weight="bold" font-family="Cairo">SSD</text>
    <rect x="55" y="110" width="20" height="12" rx="2" fill="#1e3a5f"/>
    <rect x="80" y="110" width="20" height="12" rx="2" fill="#1e3a5f"/>
    <rect x="105" y="110" width="35" height="12" rx="2" fill="#2563eb" opacity="0.3"/>
    <rect x="55" y="128" width="90" height="12" rx="3" fill="#1e3a5f" stroke="#2563eb" stroke-width="1"/>
    <rect x="55" y="131" width="50" height="6" rx="3" fill="#ff6b00" opacity="0.3"/>
  </svg>`,
  webcam: `<svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="75" r="35" fill="#1e3a5f" stroke="#2563eb" stroke-width="2"/>
    <circle cx="100" cy="75" r="25" fill="#0d1b2a"/>
    <circle cx="100" cy="75" r="15" fill="#111827" stroke="#ff6b00" stroke-width="1.5"/>
    <circle cx="100" cy="75" r="6" fill="#ff6b00" opacity="0.4"/>
    <circle cx="100" cy="75" r="2" fill="#ff6b00"/>
    <circle cx="118" cy="65" r="3" fill="#22c55e" opacity="0.7"/>
    <rect x="88" y="112" width="24" height="20" rx="4" fill="#1e3a5f"/>
    <rect x="75" y="132" width="50" height="6" rx="3" fill="#1e3a5f" stroke="#2563eb" stroke-width="1"/>
    <rect x="90" y="135" width="20" height="3" rx="1.5" fill="#2563eb" opacity="0.3"/>
    <path d="M75 140 L65 155" stroke="#2563eb" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
    <path d="M125 140 L135 155" stroke="#2563eb" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
  </svg>`
};

AqabaPC.productsPage = {
  currentFilter: 'الكل',
  searchQuery: '',

  getFiltered() {
    return AqabaPC.products.filter(p => {
      const matchCategory = this.currentFilter === 'الكل' || p.category === this.currentFilter;
      const matchSearch = !this.searchQuery || p.name.includes(this.searchQuery) || p.desc.includes(this.searchQuery);
      return matchCategory && matchSearch;
    });
  },

  render() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const filtered = this.getFiltered();

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="no-results">لا توجد منتجات مطابقة للبحث</div>';
      return;
    }

    grid.innerHTML = filtered.map(product => `
      <div class="product-card reveal" data-category="${product.category}">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <div class="product-image">
          ${AqabaPC.productSVGs[product.icon] || ''}
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="desc">${product.desc || ''}</p>
          <div class="product-bottom">
            <span class="product-price">${product.price} <small>د.أ</small></span>
            <button class="add-cart-btn" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" title="أضف للسلة">+</button>
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.AqabaPC.cart) {
          window.AqabaPC.cart.add({
            id: parseInt(btn.dataset.id),
            name: btn.dataset.name,
            price: parseInt(btn.dataset.price)
          });
        }
      });
    });

    const revealEls = grid.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('active'), idx * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => observer.observe(el));
  },

  filter(category) {
    this.currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    this.render();
  },

  search(query) {
    this.searchQuery = query.trim();
    this.render();
  },

  init() {
    this.render();

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.filter(btn.dataset.category);
      });
    });

    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.search(e.target.value);
      });
    }
  }
};

window.AqabaPC = AqabaPC;
