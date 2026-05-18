/* ===========================================
   RUNA SHOP — Main Script
   ===========================================
   ใช้งานได้ทั้ง 2 โหมด:
   - ไม่มี backend → ใช้ DEFAULT_PRODUCTS ด้านล่าง
   - มี Netlify Functions → ดึงจาก /api/products
   =========================================== */

/* ===== สินค้าเริ่มต้น (fallback) ===== */
const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Motul 7100 4T 10W40 น้ำมันเครื่องสังเคราะห์แท้ 100%",
    description: "น้ำมันเครื่องสังเคราะห์แท้ 100% สูตร Ester ช่วยลดความร้อน ปกป้องเครื่องยนต์รอบสูง",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rash-m6f1cvlf7a2d7f.webp",
    link: "https://s.shopee.co.th/4qCXmHBDii",
    badge: "แนะนำ", badgeStyle: "default",
    category: "น้ำมันเครื่อง",
    models: ["Universal", "Forza350", "PCX160", "Click125i"],
    price: 520, originalPrice: 620, rating: 4.9, sold: 2.3, freeShipping: true
  },
  {
    id: "p2",
    name: "Motul Scooter Gear Plus 80W90 น้ำมันเฟืองท้าย",
    description: "น้ำมันเฟืองท้ายสูตร Technosynthese® ลดเสียงเฟือง ลดการสึกหรอ",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rash-m4oacg7rho0kff.webp",
    link: "https://s.shopee.co.th/6VKllQvVaM",
    badge: "ยอดนิยม", badgeStyle: "alt-1",
    category: "น้ำมันเฟืองท้าย",
    models: ["Forza350", "PCX160", "Click125i", "ADV160"],
    price: 290, originalPrice: 350, rating: 4.8, sold: 1.8, freeShipping: true
  },
  {
    id: "p3",
    name: "Bendix ผ้าเบรค FORZA350 ของแท้ คุณภาพสูง",
    description: "ผ้าเบรคคุณภาพสูง เบรคมั่นใจ จับดี ทนความร้อน",
    image: "https://down-th.img.susercontent.com/file/th-11134207-81ztq-mhwy8oo5z37l79.webp",
    link: "https://s.shopee.co.th/qgP19GSgu",
    badge: "แนะนำ", badgeStyle: "default",
    category: "ผ้าเบรค",
    models: ["Forza350"],
    price: 680, originalPrice: 820, rating: 4.9, sold: 0.9, freeShipping: true
  },
  {
    id: "p4",
    name: "Liqui Moly Coolant RAF 12 PLUS น้ำยาหล่อเย็นเกรดพรีเมียม",
    description: "น้ำยาหล่อเย็นคุณภาพสูง ควบคุมอุณหภูมิ ลดสนิม",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7r98o-lkoz1ombtu1m34.webp",
    link: "https://s.shopee.co.th/1BJFPyjcWt",
    badge: "ยอดนิยม", badgeStyle: "alt-1",
    category: "น้ำยาหล่อเย็น",
    models: ["Universal", "Forza350", "PCX160", "ADV160"],
    price: 450, originalPrice: 550, rating: 4.7, sold: 1.2, freeShipping: true
  },
  {
    id: "p5",
    name: "สายพาน FORZA350 แท้ศูนย์ HONDA OEM",
    description: "สายพานแท้ศูนย์ มาตรฐาน OEM รองรับการใช้งานเต็มประสิทธิภาพ",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rash-m6hn7kn9ym9b6e.webp",
    link: "https://s.shopee.co.th/2BBmbz61Qp",
    badge: "ของแท้", badgeStyle: "alt-2",
    category: "สายพาน",
    models: ["Forza350"],
    price: 1290, originalPrice: 1490, rating: 5.0, sold: 0.5, freeShipping: true
  },
  {
    id: "p6",
    name: "ไส้กรองอากาศ FORZA350 แท้ศูนย์ HONDA",
    description: "กรองอากาศสะอาด เพิ่มประสิทธิภาพการเผาไหม้",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rask-m96uoczzdu8w5c.webp",
    link: "https://s.shopee.co.th/4VZhOLNMil",
    badge: "ของแท้", badgeStyle: "alt-2",
    category: "ไส้กรองอากาศ",
    models: ["Forza350"],
    price: 320, originalPrice: 380, rating: 4.8, sold: 1.1, freeShipping: true
  },
  {
    id: "p7",
    name: "หัวเทียน HONDA NGK FORZA350 แท้",
    description: "จุดระเบิดแม่นยำ สตาร์ทง่าย รอบเดินเบานิ่ง",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7ras9-m7osj3rfmyhkf8.webp",
    link: "https://s.shopee.co.th/3B4Jnwd3Q6",
    badge: "แนะนำ", badgeStyle: "default",
    category: "หัวเทียน",
    models: ["Forza350"],
    price: 240, originalPrice: 290, rating: 4.9, sold: 2.0, freeShipping: true
  }
];

const DEFAULT_MODELS = ["Forza350", "PCX160", "Click125i", "ADV160", "Universal"];

/* ====== STATE ====== */
let PRODUCTS = [...DEFAULT_PRODUCTS];
let MODELS = ["ทั้งหมด", ...DEFAULT_MODELS];
let activeModel = "ทั้งหมด";
let activeCategory = "all";
let searchQuery = "";

/* ===========================================
   API LOADER
   =========================================== */
async function loadFromApi() {
  try {
    const res = await fetch("/api/products", { cache: "no-store" });
    if (!res.ok) return false;
    const data = await res.json();
    if (Array.isArray(data?.products) && data.products.length) {
      PRODUCTS = data.products;
    }
    if (Array.isArray(data?.models) && data.models.length) {
      MODELS = ["ทั้งหมด", ...data.models];
      if (!MODELS.includes(activeModel)) activeModel = "ทั้งหมด";
    }
    renderFilterChips();
    renderProducts();
    console.log("[RUNA SHOP] Loaded:", PRODUCTS.length, "products");
    return true;
  } catch {
    console.log("[RUNA SHOP] Using default products");
    return false;
  }
}

/* ===========================================
   PRODUCT RENDERING
   =========================================== */
function getFilteredProducts() {
  let list = [...PRODUCTS];
  if (activeModel !== "ทั้งหมด") {
    list = list.filter(p => Array.isArray(p.models) && p.models.includes(activeModel));
  }
  if (activeCategory !== "all") {
    list = list.filter(p => p.category === activeCategory);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p =>
      (p.name || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q)
    );
  }
  return list;
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("grid-empty");
  if (!grid) return;

  const list = getFilteredProducts();

  if (list.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  grid.innerHTML = list.map((p, i) => buildCard(p, i)).join("");
  if (window.AOS) AOS.refreshHard();
}

function buildCard(p, i) {
  const discount = p.price && p.originalPrice && p.originalPrice > p.price
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;

  const badgeStyle = p.badgeStyle && p.badgeStyle !== "default" ? p.badgeStyle : "";
  const rating = typeof p.rating === "number" ? p.rating.toFixed(1) : null;
  const sold = typeof p.sold === "number"
    ? (p.sold >= 1 ? `${p.sold}k+` : `${Math.round(p.sold * 1000)}+`)
    : null;

  return `
    <article class="card" data-aos="fade-up" data-aos-delay="${(i % 4) * 60}" data-aos-duration="600">
      <div class="card-img-wrap">
        ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ""}
        ${p.badge ? `<span class="mall-badge ${badgeStyle}">${escapeHtml(p.badge)}</span>` : ""}
        <img
          class="card-img"
          src="${escapeAttr(p.image || '')}"
          alt="${escapeAttr(p.name)}"
          loading="lazy"
          decoding="async"
          onload="this.classList.add('loaded')"
          onerror="this.style.opacity='0.3';this.alt='ไม่พบรูป'"
        />
      </div>

      <div class="card-body">
        <h3 class="card-title">${escapeHtml(p.name)}</h3>

        ${p.category || p.freeShipping ? `
          <div class="card-tags">
            ${p.freeShipping ? `<span class="card-tag green">ส่งฟรี</span>` : ""}
            ${p.category ? `<span class="card-tag">${escapeHtml(p.category)}</span>` : ""}
          </div>
        ` : ""}

        ${p.price ? `
          <div class="card-price-row">
            <span class="card-price"><small>฿</small>${formatPrice(p.price)}</span>
            ${p.originalPrice && p.originalPrice > p.price ?
              `<span class="card-price-original">฿${formatPrice(p.originalPrice)}</span>` : ""}
          </div>
        ` : ""}

        ${(rating || sold) ? `
          <div class="card-meta">
            ${rating ? `<span class="card-rating"><span class="star">★</span> ${rating}</span>` : "<span></span>"}
            ${sold ? `<span class="card-sold">ขายแล้ว ${sold}</span>` : ""}
          </div>
        ` : ""}

        <a href="${escapeAttr(p.link)}" target="_blank" rel="noopener noreferrer"
           class="card-btn" data-product="${escapeAttr(p.name)}"
           aria-label="สั่งซื้อ ${escapeAttr(p.name)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span>สั่งซื้อ</span>
        </a>
      </div>
    </article>
  `;
}

function formatPrice(n) {
  return Number(n).toLocaleString("en-US");
}

/* ===========================================
   FILTER CHIPS (รุ่นรถ)
   =========================================== */
function renderFilterChips() {
  const wrap = document.getElementById("filter-chips");
  if (!wrap) return;

  wrap.innerHTML = MODELS.map(m => `
    <button class="chip ${m === activeModel ? 'active' : ''}" data-model="${escapeAttr(m)}">${escapeHtml(m)}</button>
  `).join("");

  wrap.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      activeModel = chip.dataset.model;
      wrap.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderProducts();
      // เลื่อนเข้าจอ
      chip.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });
  });
}

/* ===========================================
   CATEGORY STRIP
   =========================================== */
function setupCategories() {
  const cats = document.querySelectorAll(".cat-item");
  cats.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = item.dataset.cat;
      activeCategory = cat;
      cats.forEach(c => c.classList.remove("active"));
      item.classList.add("active");
      renderProducts();
      // scroll to products
      const target = document.getElementById("products");
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* ===========================================
   HEADER SCROLL
   =========================================== */
function setupHeader() {
  const header = document.getElementById("app-header");
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ===========================================
   FLASH DEAL TIMER (countdown to midnight)
   =========================================== */
function setupTimer() {
  const h = document.getElementById("fd-hours");
  const m = document.getElementById("fd-minutes");
  const s = document.getElementById("fd-seconds");
  if (!h || !m || !s) return;

  function tick() {
    const now = new Date();
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    const diff = Math.max(0, end - now);
    const hh = Math.floor(diff / 3.6e6);
    const mm = Math.floor((diff % 3.6e6) / 6e4);
    const ss = Math.floor((diff % 6e4) / 1000);
    h.textContent = String(hh).padStart(2, "0");
    m.textContent = String(mm).padStart(2, "0");
    s.textContent = String(ss).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

/* ===========================================
   SEARCH
   =========================================== */
function setupSearch() {
  const input = document.getElementById("search-input");
  const btn = document.getElementById("search-btn");
  if (!input) return;

  let timer;
  const apply = () => {
    searchQuery = input.value.trim();
    renderProducts();
  };

  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 250);
  });

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      apply();
      input.blur();
      const target = document.getElementById("products");
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  });

  if (btn) {
    btn.addEventListener("click", () => {
      apply();
      const target = document.getElementById("products");
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  }
}

/* ===========================================
   BOTTOM NAV — Scroll-spy + smooth anchor
   =========================================== */
function setupBottomNav() {
  const items = document.querySelectorAll(".bn-item");
  items.forEach(item => {
    item.addEventListener("click", () => {
      items.forEach(i => i.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // scroll spy
  const sections = ["home", "products", "about", "contact"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    let current = "home";
    for (const sec of sections) {
      const top = sec.getBoundingClientRect().top;
      if (top < 140) current = sec.id;
    }
    items.forEach(item => {
      item.classList.toggle("active", item.dataset.target === current);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ===========================================
   BACK TO TOP
   =========================================== */
function setupBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) btn.classList.add("visible");
    else btn.classList.remove("visible");
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ===========================================
   CARD BUY CLICK (toast feedback)
   =========================================== */
function setupCardActions() {
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-btn");
    if (!btn) return;
    const name = btn.dataset.product || "สินค้า";
    showToast(`🛒 กำลังเปิด Shopee — ${name}`);
  });
}

function showToast(text) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = text;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ===========================================
   UTILS
   =========================================== */
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function escapeAttr(str) { return escapeHtml(str); }

function setupYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* Detect color-scheme — apply auto-dark */
function setupAutoDark() {
  document.body.classList.add("auto-dark");
}

/* ===========================================
   INIT
   =========================================== */
document.addEventListener("DOMContentLoaded", () => {
  setupAutoDark();
  setupHeader();
  setupTimer();
  setupCategories();
  setupSearch();
  setupBottomNav();
  setupBackToTop();
  setupCardActions();
  setupYear();

  // initial paint (fast)
  renderFilterChips();
  renderProducts();

  // AOS — iOS-style soft easing
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 40,
      delay: 0,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  }

  // sync from server if available
  loadFromApi();
});
