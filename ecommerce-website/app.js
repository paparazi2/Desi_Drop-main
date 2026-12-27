const PRODUCTS = [
  { id: 1, name: "Classic Cotton T-Shirt", category: "clothing", price: 499, mrp: 999, rating: 4.3, hue: 16 },
  { id: 2, name: "Slim-Fit Denim Jeans", category: "clothing", price: 1299, mrp: 2199, rating: 4.5, hue: 214 },
  { id: 3, name: "Hooded Sweatshirt", category: "clothing", price: 999, mrp: 1799, rating: 4.4, hue: 262 },
  { id: 4, name: "Wireless Earbuds", category: "electronics", price: 1499, mrp: 2999, rating: 4.2, hue: 190 },
  { id: 5, name: "Bluetooth Speaker", category: "electronics", price: 1999, mrp: 3499, rating: 4.6, hue: 150 },
  { id: 6, name: "Smart Watch Series 5", category: "electronics", price: 2499, mrp: 4999, rating: 4.1, hue: 330 },
  { id: 7, name: "Leather Wallet", category: "accessories", price: 599, mrp: 1199, rating: 4.4, hue: 32 },
  { id: 8, name: "UV-Protect Sunglasses", category: "accessories", price: 799, mrp: 1599, rating: 4.0, hue: 48 },
  { id: 9, name: "Canvas Backpack", category: "accessories", price: 1099, mrp: 1999, rating: 4.5, hue: 96 },
];

const FREE_DELIVERY_ABOVE = 999;
const DELIVERY_FEE = 49;

let activeCategory = "all";
let searchTerm = "";
const cart = new Map(); // productId -> quantity

const grid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const cartCount = document.getElementById("cartCount");
const drawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const toast = document.getElementById("toast");

const inr = (n) => "₹" + n.toLocaleString("en-IN");

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => { toast.hidden = true; }, 2200);
}

function visibleProducts() {
  return PRODUCTS.filter((p) =>
    (activeCategory === "all" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(searchTerm)
  );
}

function renderProducts() {
  const items = visibleProducts();
  emptyState.hidden = items.length > 0;
  grid.innerHTML = items.map((p) => {
    const off = Math.round((1 - p.price / p.mrp) * 100);
    return `
      <article class="card">
        <div class="thumb" style="background: linear-gradient(135deg, hsl(${p.hue} 70% 55%), hsl(${p.hue + 40} 70% 42%))">
          ${p.name.charAt(0)}
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="category">${p.category}</p>
          <p class="rating">★ ${p.rating.toFixed(1)}</p>
          <div class="price-row">
            <span class="price">${inr(p.price)}</span>
            <span class="mrp">${inr(p.mrp)}</span>
            <span class="off">${off}% off</span>
          </div>
          <button class="add-btn" data-add="${p.id}">Add to cart</button>
        </div>
      </article>`;
  }).join("");
}

function cartTotals() {
  let count = 0;
  let subtotal = 0;
  for (const [id, qty] of cart) {
    const product = PRODUCTS.find((p) => p.id === id);
    count += qty;
    subtotal += product.price * qty;
  }
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  return { count, subtotal, delivery, total: subtotal + delivery };
}

function renderCart() {
  const { count, subtotal, delivery, total } = cartTotals();
  cartCount.textContent = count;
  cartEmpty.hidden = count > 0;
  cartItems.innerHTML = [...cart.entries()].map(([id, qty]) => {
    const p = PRODUCTS.find((item) => item.id === id);
    return `
      <li>
        <div>
          <strong>${p.name}</strong><br>
          <span>${inr(p.price)} × ${qty} = ${inr(p.price * qty)}</span>
        </div>
        <div class="qty">
          <button data-dec="${id}" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button data-inc="${id}" aria-label="Increase quantity">+</button>
        </div>
      </li>`;
  }).join("");
  document.getElementById("cartTotal").textContent = inr(subtotal);
  document.getElementById("deliveryFee").textContent = delivery === 0 ? "Free" : inr(delivery);
  document.getElementById("grandTotal").textContent = inr(total);
  document.getElementById("checkoutBtn").disabled = count === 0;
}

function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  const product = PRODUCTS.find((p) => p.id === id);
  showToast(`${product.name} added to cart`);
}

document.getElementById("filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll("#filters button").forEach((b) =>
    b.classList.toggle("active", b === button));
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

cartItems.addEventListener("click", (event) => {
  const inc = event.target.closest("button[data-inc]");
  const dec = event.target.closest("button[data-dec]");
  if (inc) {
    const id = Number(inc.dataset.inc);
    cart.set(id, cart.get(id) + 1);
  }
  if (dec) {
    const id = Number(dec.dataset.dec);
    const qty = cart.get(id) - 1;
    if (qty <= 0) cart.delete(id); else cart.set(id, qty);
  }
  if (inc || dec) renderCart();
});

document.getElementById("cartBtn").addEventListener("click", () => { drawer.hidden = false; });
document.getElementById("closeCart").addEventListener("click", () => { drawer.hidden = true; });

document.getElementById("checkoutBtn").addEventListener("click", () => {
  const { total } = cartTotals();
  cart.clear();
  renderCart();
  drawer.hidden = true;
  showToast(`Order placed (demo) — total ${inr(total)}. Thank you!`);
});

renderProducts();
renderCart();
