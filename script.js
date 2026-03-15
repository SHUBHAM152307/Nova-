// ─── DATA ───
const products = [
  {
    id: 1,
    name: "Chronos Pro Watch",
    cat: "watches",
    price: 24999,
    old: 32000,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=480&q=80",
    desc: "Swiss automatic movement, sapphire crystal glass, titanium case",
    rating: 4.9,
    rev: 312,
    badge: "hot",
  },
  {
    id: 2,
    name: "Celestia Timepiece",
    cat: "watches",
    price: 18500,
    old: null,
    img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=480&q=80",
    desc: "Minimalist design with Japanese quartz movement, leather strap",
    rating: 4.7,
    rev: 189,
    badge: "new",
  },
  {
    id: 3,
    name: "Sport Diver 300M",
    cat: "watches",
    price: 16999,
    old: 21000,
    img: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=480&q=80",
    desc: "300m water resistant, ceramic bezel, luminous hands",
    rating: 4.8,
    rev: 245,
    badge: "sale",
  },
  {
    id: 4,
    name: "Noir Leather Tote",
    cat: "bags",
    price: 8499,
    old: 11000,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=480&q=80",
    desc: "Full-grain Italian leather, hand-stitched, spacious compartments",
    rating: 4.8,
    rev: 187,
    badge: "sale",
  },
  {
    id: 5,
    name: "Executive Briefcase",
    cat: "bags",
    price: 12499,
    old: 16000,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=480&q=80",
    desc: "Vegetable tanned leather, padded laptop sleeve, solid brass hardware",
    rating: 4.8,
    rev: 89,
    badge: "hot",
  },
  {
    id: 6,
    name: "Suede Mini Wallet",
    cat: "bags",
    price: 2499,
    old: null,
    img: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=480&q=80",
    desc: "Italian suede, RFID blocking, card slots and coin pocket",
    rating: 4.7,
    rev: 412,
    badge: null,
  },
  {
    id: 7,
    name: "Pro Noise-Cancel Headphones",
    cat: "tech",
    price: 19999,
    old: 24999,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=480&q=80",
    desc: "40hr battery life, ANC, Hi-Res audio certified, foldable design",
    rating: 4.9,
    rev: 634,
    badge: "hot",
  },
  {
    id: 8,
    name: "Smart Fitness Band",
    cat: "tech",
    price: 4999,
    old: 7500,
    img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=480&q=80",
    desc: "24/7 health tracking, SpO2 monitor, 7-day battery, swim-proof",
    rating: 4.6,
    rev: 891,
    badge: "sale",
  },
  {
    id: 9,
    name: "True Wireless Earbuds",
    cat: "tech",
    price: 9999,
    old: 13000,
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=480&q=80",
    desc: "Active noise cancellation, 28hr total battery, IPX5 rated",
    rating: 4.8,
    rev: 523,
    badge: "new",
  },
  {
    id: 10,
    name: "Lumière Vitamin C Serum",
    cat: "skincare",
    price: 2799,
    old: null,
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=480&q=80",
    desc: "10% Vitamin C + hyaluronic acid, brightening formula, 30ml",
    rating: 4.9,
    rev: 674,
    badge: "new",
  },
  {
    id: 11,
    name: "Retinol Night Repair",
    cat: "skincare",
    price: 3299,
    old: 4200,
    img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=480&q=80",
    desc: "Advanced retinol complex, peptides, anti-aging overnight cream",
    rating: 4.7,
    rev: 338,
    badge: "sale",
  },
  {
    id: 12,
    name: "Air Zoom Runner",
    cat: "footwear",
    price: 7999,
    old: 10500,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=480&q=80",
    desc: "Responsive foam sole, breathable knit upper, all-terrain grip",
    rating: 4.8,
    rev: 921,
    badge: "hot",
  },
  {
    id: 13,
    name: "Premium Leather Sneakers",
    cat: "footwear",
    price: 11499,
    old: null,
    img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=480&q=80",
    desc: "Full-grain leather upper, cushioned insole, hand-finished sole",
    rating: 4.7,
    rev: 203,
    badge: "new",
  },
];

const orders_data = [
  {
    num: "#NOVA-847291",
    date: "12 Feb 2025",
    status: "delivered",
    items: [
      {
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&q=80",
        name: "Chronos Pro Watch",
      },
      {
        img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=80&q=80",
        name: "TWS Earbuds",
      },
    ],
    total: 34998,
    count: 2,
    track: 100,
  },
  {
    num: "#NOVA-615043",
    date: "28 Feb 2025",
    status: "shipped",
    items: [
      {
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&q=80",
        name: "Pro Headphones",
      },
    ],
    total: 19999,
    count: 1,
    track: 65,
  },
  {
    num: "#NOVA-302817",
    date: "08 Mar 2025",
    status: "processing",
    items: [
      {
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&q=80",
        name: "Air Zoom Runner",
      },
      {
        img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=80&q=80",
        name: "Lumière Serum",
      },
      {
        img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=80&q=80",
        name: "Noir Tote",
      },
    ],
    total: 19297,
    count: 3,
    track: 20,
  },
];

let cart = [];
let wishlist = new Set();
let activeCategory = "all";
let currentUser = { name: "Arjun Shah", email: "demo@nova.com", initials: "A" };
let modalProductId = null;
let modalQty = 1;
let promoActive = false;

// ─── LOGIN ───
function switchLoginTab(tab, el) {
  document
    .querySelectorAll(".login-tab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("loginForm").style.display =
    tab === "login" ? "flex" : "none";
  document.getElementById("registerForm").style.display =
    tab === "register" ? "flex" : "none";
}

function doLogin() {
  document.getElementById("loginPage").classList.remove("active");
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("appPage").classList.add("active");
  renderFeatured();
  renderOrders();
  renderShop();
  updateProfileStats();
  toast("👋", "Welcome back, Arjun!");
}

function logout() {
  document.getElementById("appPage").classList.remove("active");
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("loginPage").classList.add("active");
  toast("👋", "Signed out successfully");
}

// ─── NAVIGATION ───
function showSection(sec, btnEl) {
  document
    .querySelectorAll(".section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("sec-" + sec).classList.add("active");
  document
    .querySelectorAll(".nav-link")
    .forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  else {
    const map = { home: 0, shop: 1, orders: 2 };
    if (sec in map)
      document.querySelectorAll(".nav-link")[map[sec]]?.classList.add("active");
  }
  if (sec === "checkout") renderCheckout();
  if (sec === "profile") updateProfileStats();
}

function goCheckout() {
  if (!cart.length) {
    toast("⚠️", "Your cart is empty!");
    return;
  }
  toggleCart();
  setTimeout(() => showSection("checkout"), 350);
}

function toggleMNav() {
  document.getElementById("mobileNav").classList.toggle("open");
}

// ─── PRODUCTS ───
function buildCard(p, delay = 0) {
  const badge = p.badge
    ? `<div class="pcard-badge b-${p.badge}">${p.badge === "new" ? "✦ New" : p.badge === "sale" ? "% Sale" : "🔥 Hot"}</div>`
    : "";
  const oldP = p.old
    ? `<span class="price-old">₹${p.old.toLocaleString()}</span>`
    : "";
  const wa = wishlist.has(p.id) ? "on" : "";
  const stars = "★".repeat(Math.floor(p.rating)) + (p.rating % 1 ? "½" : "");
  return `<div class="pcard" style="animation-delay:${delay}s" data-id="${p.id}">
    <div class="pcard-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy" onclick="openModal(${p.id})">
      ${badge}
      <button class="pcard-wish ${wa}" onclick="toggleWish(event,${p.id})">♥</button>
    </div>
    <div class="pcard-body">
      <div class="pcard-cat">${p.cat}</div>
      <div class="pcard-name" onclick="openModal(${p.id})">${p.name}</div>
      <div class="pcard-desc">${p.desc}</div>
      <div class="pcard-rating"><span class="stars">${stars}</span><span class="rc">${p.rating} (${p.rev})</span></div>
      <div class="pcard-foot">
        <div><span class="price-now">₹${p.price.toLocaleString()}</span>${oldP}</div>
        <button class="add-btn" onclick="addToCart(event,${p.id})">+</button>
      </div>
    </div>
  </div>`;
}

function renderFeatured() {
  const hot = products.filter((p) => p.badge).slice(0, 4);
  document.getElementById("featuredGrid").innerHTML = hot
    .map((p, i) => buildCard(p, i * 0.06))
    .join("");
}

function renderShop() {
  const q = (
    document.getElementById("searchInput") || { value: "" }
  ).value.toLowerCase();
  const sort = (document.getElementById("sortSel") || { value: "def" }).value;
  let f = products.filter((p) => {
    const cm = activeCategory === "all" || p.cat === activeCategory;
    const sm =
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.cat.includes(q);
    return cm && sm;
  });
  if (sort === "pa") f.sort((a, b) => a.price - b.price);
  else if (sort === "pd") f.sort((a, b) => b.price - a.price);
  else if (sort === "rat") f.sort((a, b) => b.rating - a.rating);
  const resEl = document.getElementById("resCount");
  if (resEl) resEl.textContent = f.length;
  const grid = document.getElementById("shopGrid");
  if (grid)
    grid.innerHTML = f.length
      ? f.map((p, i) => buildCard(p, i * 0.04)).join("")
      : '<div class="empty-grid"><div class="empty-icon">🔍</div><div class="empty-h">No products found</div><div class="empty-p">Try different filters or search</div></div>';
}

function filterProducts() {
  renderShop();
}

function setCategory(el) {
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  el.classList.add("active");
  activeCategory = el.dataset.cat;
  filterProducts();
}

function setChip(cat) {
  activeCategory = cat;
  document.querySelectorAll(".chip").forEach((c) => {
    c.classList.remove("active");
    if (c.dataset.cat === cat) c.classList.add("active");
  });
  renderShop();
}

function toggleWish(e, id) {
  e.stopPropagation();
  const btn = e.currentTarget;
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.classList.remove("on");
    toast("💔", "Removed from wishlist");
  } else {
    wishlist.add(id);
    btn.classList.add("on");
    toast("❤️", "Added to wishlist");
  }
  updateProfileStats();
}

// ─── MODAL ───
function openModal(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  modalProductId = id;
  modalQty = 1;
  document.getElementById("modalImgSrc").src = p.img;
  document.getElementById("modalCat").textContent = p.cat;
  document.getElementById("modalName").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalRating").textContent =
    `${p.rating} (${p.rev} reviews)`;
  document.getElementById("modalPrice").textContent =
    `₹${p.price.toLocaleString()}`;
  document.getElementById("modalQty").textContent = 1;
  const oldEl = document.getElementById("modalOld");
  const saveEl = document.getElementById("modalSave");
  if (p.old) {
    oldEl.textContent = `₹${p.old.toLocaleString()}`;
    oldEl.style.display = "";
    const pct = Math.round(((p.old - p.price) / p.old) * 100);
    saveEl.textContent = `Save ${pct}%`;
    saveEl.style.display = "";
  } else {
    oldEl.style.display = "none";
    saveEl.style.display = "none";
  }
  document.getElementById("productModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  document.getElementById("productModal").classList.remove("open");
  document.body.style.overflow = "";
}
function changeModalQty(d) {
  modalQty = Math.max(1, modalQty + d);
  document.getElementById("modalQty").textContent = modalQty;
}
function addFromModal() {
  if (!modalProductId) return;
  const p = products.find((x) => x.id === modalProductId);
  for (let i = 0; i < modalQty; i++) {
    const ex = cart.find((x) => x.id === p.id);
    if (ex) ex.qty++;
    else cart.push({ ...p, qty: 1 });
  }
  updateCart();
  closeModal();
  toast("✓", `${p.name} added to cart`);
}

// ─── CART ───
function addToCart(e, id) {
  e.stopPropagation();
  const p = products.find((x) => x.id === id);
  const ex = cart.find((x) => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  const btn = e.currentTarget;
  btn.style.transform = "scale(0.8)";
  setTimeout(() => (btn.style.transform = ""), 200);
  updateCart();
  toast("✓", `${p.name} added`);
}

function updateCart() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const tax = Math.round(total * 0.18);
  const badge = document.getElementById("cartBadge");
  badge.textContent = count;
  badge.classList.toggle("show", count > 0);
  document.getElementById("cartCount").textContent = `(${count})`;
  document.getElementById("cSub").textContent = "₹" + total.toLocaleString();
  document.getElementById("cGst").textContent = "₹" + tax.toLocaleString();
  document.getElementById("cTotal").textContent =
    "₹" + (total + tax).toLocaleString();
  document.getElementById("cartFoot").style.display = cart.length
    ? "block"
    : "none";
  renderCartList();
}

function renderCartList() {
  const wrap = document.getElementById("cartList");
  if (!cart.length) {
    wrap.innerHTML =
      '<div class="cart-empty-state"><div class="ces-icon">🛍️</div><div class="ces-text">Your cart is empty</div><div class="ces-sub">Add items to get started</div></div>';
    return;
  }
  wrap.innerHTML = "";
  cart.forEach((item) => {
    const d = document.createElement("div");
    d.className = "citem";
    d.id = `ci-${item.id}`;
    d.innerHTML = `<div class="ci-thumb"><img src="${item.img}" alt="${item.name}"></div><div class="ci-info"><div class="ci-name">${item.name}</div><div class="ci-cat">${item.cat}</div><div class="ci-price">₹${(item.price * item.qty).toLocaleString()}</div></div><div class="ci-controls"><button class="cqb" onclick="cqty(${item.id},-1)">−</button><span class="cqn">${item.qty}</span><button class="cqb" onclick="cqty(${item.id},1)">+</button></div><button class="cdel" onclick="crem(${item.id})">🗑</button>`;
    wrap.appendChild(d);
  });
}

function cqty(id, d) {
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) {
    crem(id);
    return;
  }
  updateCart();
}
function crem(id) {
  const el = document.getElementById(`ci-${id}`);
  if (el) el.classList.add("rem");
  setTimeout(() => {
    cart = cart.filter((x) => x.id !== id);
    updateCart();
  }, 300);
}
function toggleCart() {
  document.getElementById("cartSide").classList.toggle("open");
  document.getElementById("cartOv").classList.toggle("open");
}

// ─── CHECKOUT ───
function renderCheckout() {
  const wrap = document.getElementById("checkoutItems");
  wrap.innerHTML = cart
    .map(
      (i) =>
        `<div class="oi"><div class="oi-img"><img src="${i.img}" alt="${i.name}"></div><div class="oi-name">${i.name}<div class="oi-qty">×${i.qty}</div></div><div class="oi-price">₹${(i.price * i.qty).toLocaleString()}</div></div>`,
    )
    .join("");
  updateBill();
}

function updateBill() {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = promoActive ? Math.round(sub * 0.2) : 0;
  const taxable = sub - disc;
  const gst = Math.round(taxable * 0.18);
  const total = taxable + gst;
  document.getElementById("billSub").textContent = "₹" + sub.toLocaleString();
  document.getElementById("billGst").textContent = "₹" + gst.toLocaleString();
  document.getElementById("billTotal").textContent =
    "₹" + total.toLocaleString();
  document.getElementById("billDiscRow").style.display = promoActive
    ? "flex"
    : "none";
  if (promoActive)
    document.getElementById("billDisc").textContent =
      "-₹" + disc.toLocaleString();
}

function applyPromo() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msg = document.getElementById("promoMsg");
  if (code === "NOVA20") {
    promoActive = true;
    msg.style.display = "block";
    updateBill();
    toast("🎉", "Promo code applied! 20% off");
  } else {
    msg.style.display = "none";
    msg.textContent = "✕ Invalid code";
    msg.style.color = "var(--red)";
    msg.style.display = "block";
    setTimeout(() => (msg.style.display = "none"), 2000);
  }
}

function selectPay(el, type) {
  document
    .querySelectorAll(".pay-opt")
    .forEach((p) => p.classList.remove("selected"));
  el.classList.add("selected");
  const cf = document.getElementById("cardFields");
  if (type === "card") cf.classList.add("show");
  else cf.classList.remove("show");
}

function placeOrder() {
  if (!cart.length) {
    toast("⚠️", "Cart is empty!");
    return;
  }
  const num = "#NOVA-" + Math.floor(Math.random() * 900000 + 100000);
  // Add to orders
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = promoActive ? Math.round(sub * 0.2) : 0;
  const gst = Math.round((sub - disc) * 0.18);
  const total = sub - disc + gst;
  orders_data.unshift({
    num,
    date: new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    status: "processing",
    items: cart.slice(0, 3).map((i) => ({ img: i.img, name: i.name })),
    total,
    count: cart.reduce((s, i) => s + i.qty, 0),
    track: 5,
  });
  document.getElementById("sucNum").textContent = num;
  document.getElementById("sucOv").classList.add("open");
  confetti();
}

function afterOrder() {
  cart = [];
  promoActive = false;
  document.getElementById("sucOv").classList.remove("open");
  updateCart();
  renderOrders();
  showSection("orders");
  toast("📦", "Order confirmed! Tracking started.");
}

// ─── ORDERS ───
function renderOrders() {
  const wrap = document.getElementById("orderCards");
  const stClass = {
    delivered: "st-delivered",
    shipped: "st-shipped",
    processing: "st-processing",
  };
  const stLabel = {
    delivered: "✓ Delivered",
    shipped: "🚚 Shipped",
    processing: "⏳ Processing",
  };
  const steps = {
    delivered: [
      "Order Placed",
      "Confirmed",
      "Dispatched",
      "Out for Delivery",
      "Delivered",
    ],
    shipped: [
      "Order Placed",
      "Confirmed",
      "Dispatched",
      "Out for Delivery",
      "Delivered",
    ],
    processing: [
      "Order Placed",
      "Confirmed",
      "Dispatched",
      "Out for Delivery",
      "Delivered",
    ],
  };
  wrap.innerHTML = orders_data
    .map((o, i) => {
      const imgs = o.items
        .map(
          (it) =>
            `<div class="oi-thumb"><img src="${it.img}" alt="${it.name}"></div>`,
        )
        .join("");
      const extra =
        o.count > 3 ? `<div class="oi-more">+${o.count - 3}</div>` : "";
      const stepsDone = Math.ceil(o.track / 25);
      const stepsHtml = steps[o.status]
        .map(
          (s, si) =>
            `<div class="ts ${si < stepsDone ? "done" : ""}">${s}</div>`,
        )
        .join("");
      return `<div class="ocard" style="animation-delay:${i * 0.08}s">
      <div class="ocard-head">
        <div><div class="ocard-num">${o.num}</div><div class="ocard-date">${o.date}</div></div>
        <div class="${stClass[o.status]} ocard-status">${stLabel[o.status]}</div>
      </div>
      <div class="track-bar"><div class="track-fill" style="width:${o.track}%"></div></div>
      <div class="track-steps">${stepsHtml}</div>
      <div class="ocard-body">
        <div class="ocard-items">${imgs}${extra}</div>
        <div class="ocard-meta"><div class="om-total">₹${o.total.toLocaleString()}</div><div class="om-items">${o.count} item${o.count > 1 ? "s" : ""}</div></div>
      </div>
      <div class="ocard-actions">
        <button class="oa-btn oa-primary">View Details</button>
        <button class="oa-btn oa-ghost">Download Invoice</button>
        ${o.status !== "delivered" ? "" : '<button class="oa-btn oa-ghost">Reorder</button>'}
      </div>
    </div>`;
    })
    .join("");
  updateProfileStats();
}

// ─── PROFILE ───
function updateProfileStats() {
  const totalSpent = orders_data.reduce((s, o) => s + o.total, 0);
  document.getElementById("psOrders").textContent = orders_data.length;
  document.getElementById("psSpent").textContent =
    "₹" + Math.round(totalSpent / 1000) + "K";
  document.getElementById("psWish").textContent = wishlist.size;
  const pts = Math.min(
    1250 + (cart.reduce((s, i) => s + i.price * i.qty, 0) / 100) * 5,
    9999,
  );
  document.getElementById("loyaltyPts").textContent =
    Math.round(pts).toLocaleString();
}

function switchPTab(tab, el) {
  document
    .querySelectorAll(".ptab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  document
    .querySelectorAll(".ptab-content")
    .forEach((c) => c.classList.remove("active"));
  document.getElementById("ptab-" + tab).classList.add("active");
}

// ─── HELPERS ───
function toast(icon, msg) {
  const w = document.getElementById("toasts");
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  w.appendChild(t);
  setTimeout(() => {
    t.classList.add("out");
    setTimeout(() => t.remove(), 300);
  }, 2500);
}

function confetti() {
  const c = document.getElementById("sucConf");
  c.innerHTML = "";
  const cols = [
    "#1a56db",
    "#3b82f6",
    "#60a5fa",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#a78bfa",
  ];
  for (let i = 0; i < 90; i++) {
    const p = document.createElement("div");
    p.className = "conf";
    p.style.cssText = `left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};width:${5 + Math.random() * 9}px;height:${5 + Math.random() * 9}px;border-radius:${Math.random() > 0.5 ? "50%" : "3px"};animation-duration:${1.8 + Math.random() * 2}s;animation-delay:${Math.random() * 1.2}s;`;
    c.appendChild(p);
  }
}

function fmtCard(el) {
  let v = el.value.replace(/\D/g, "").slice(0, 16);
  el.value = v.match(/.{1,4}/g)?.join("  ") || v;
}
function fmtExp(el) {
  let v = el.value.replace(/\D/g, "").slice(0, 4);
  if (v.length >= 2) v = v.slice(0, 2) + " / " + v.slice(2);
  el.value = v;
}

// Close modal on overlay click
document.getElementById("productModal").addEventListener("click", function (e) {
  if (e.target === this) closeModal();
});

// ─── INIT ───
renderShop();
