// Responsive Navbar Toggle
const navbarToggle = document.getElementById('navbar-toggle');
const navbarLinks = document.querySelector('.navbar-links');
navbarToggle.addEventListener('click', () => {
  navbarLinks.classList.toggle('open');
});

// Section Navigation
const navLinks = document.querySelectorAll('.navbar-links a');
const sections = document.querySelectorAll('.page-section');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
    const target = this.getAttribute('href').replace('#', '');
    sections.forEach(sec => {
      if (sec.id === target) sec.classList.add('active');
      else sec.classList.remove('active');
    });
    if (window.innerWidth < 900) navbarLinks.classList.remove('open');
  });
});

// Sample Product Data
const products = [
  { id: 'ts001', name: 'Classic Cotton Tee', price: 24.99, img: 'src/assets/1.png', desc: 'Premium 100% cotton t-shirt with crew neck' },
  { id: 'ts002', name: 'Graphic Print T-shirt', price: 29.99, img: 'src/assets/2.png', desc: 'Soft cotton t-shirt with artistic front print' },
  { id: 'ts003', name: 'Striped Polo Shirt', price: 34.99, img: 'src/assets/3.png', desc: 'Classic pique polo with contrast collar' },
  { id: 'ts004', name: 'V-Neck Basic Tee', price: 22.99, img: 'src/assets/4.png', desc: 'Lightweight v-neck for layering' },
  { id: 'ts005', name: 'Oversized Fit Tee', price: 27.99, img: 'src/assets/5.png', desc: 'Relaxed fit with dropped shoulders' },
  { id: 'ts006', name: 'Performance Active Tee', price: 32.99, img: 'src/assets/6.png', desc: 'Moisture-wicking fabric for sports' },
];

// Render Products in Collection
const productList = document.getElementById('product-list');
if (productList) {
  productList.innerHTML = products.map(prod => `
    <div class="product-card">
      <img src="${prod.img}" alt="${prod.name}">
      <h2>${prod.name}</h2>
      <p>${prod.desc}</p>
      <div class="price">₹${Math.round(prod.price * 83).toLocaleString('en-IN')}</div>
      <button onclick="addToCart('${prod.id}')">Add to Cart</button>
    </div>
  `).join('');
}

// Cart Functionality (improved with quantity)
let cart = [];
function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
}
function updateCartDropdown() {
  const dropdown = document.getElementById('cart-dropdown');
  if (!dropdown) return;
  if (cart.length === 0) {
    dropdown.innerHTML = '<div class="cart-dropdown-empty">Your cart is empty.</div>';
    return;
  }
  let itemsHtml = cart.slice(0, 3).map(item => {
    const price = Math.round(item.price * 83);
    return `
      <div class='cart-dropdown-item'>
        <img src='${item.img}' class='cart-dropdown-img' alt='${item.name}'>
        <div class='cart-dropdown-info'>
          <div class='cart-dropdown-name'>${item.name}</div>
          <div class='cart-dropdown-qty'>Qty: ${item.qty}</div>
          <div class='cart-dropdown-subtotal'>₹${(price * item.qty).toLocaleString('en-IN')}</div>
        </div>
      </div>
    `;
  }).join('');
  if (cart.length > 3) {
    itemsHtml += `<div class='cart-dropdown-empty'>+${cart.length - 3} more item(s)...</div>`;
  }
  itemsHtml += `<div class='cart-dropdown-footer'><a href='#cart' class='cart-dropdown-btn'>View Cart</a></div>`;
  dropdown.innerHTML = itemsHtml;
}
window.addToCart = function(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  const cartItem = cart.find(item => item.id === id);
  if (cartItem) {
    cartItem.qty += 1;
  } else {
    cart.push({ ...prod, qty: 1 });
  }
  renderCart();
  updateCartBadge();
  updateCartDropdown();
};
function renderCart() {
  const cartItems = document.getElementById('cart-items');
  if (!cartItems) return;
  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }
  let total = 0;
  cartItems.innerHTML = cart.map(item => {
    const price = Math.round(item.price * 83);
    total += price * item.qty;
    return `
      <div class='product-card' style='position:relative;'>
        <img src='${item.img}' alt='${item.name}'>
        <h2>${item.name}</h2>
        <div class='price'>₹${price.toLocaleString('en-IN')} x 
          <button class='qty-btn' onclick='decreaseQty("${item.id}")'>-</button>
          <span class='qty-num'>${item.qty}</span>
          <button class='qty-btn' onclick='increaseQty("${item.id}")'>+</button>
          = ₹${(price * item.qty).toLocaleString('en-IN')}
        </div>
        <button class='remove-btn' onclick='removeFromCart("${item.id}")'>Remove</button>
      </div>
    `;
  }).join('');
  cartItems.innerHTML += `<div class='cart-total'><strong>Total: ₹${total.toLocaleString('en-IN')}</strong></div>`;
  updateCartBadge();
  updateCartDropdown();
}
window.increaseQty = function(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  const cartItem = cart.find(item => item.id === id);
  if (cartItem) {
    cartItem.qty += 1;
  }
  renderCart();
  updateCartBadge();
  updateCartDropdown();
};
window.decreaseQty = function(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  const cartItem = cart.find(item => item.id === id);
  if (cartItem) {
    cartItem.qty -= 1;
    if (cartItem.qty <= 0) {
      cart = cart.filter(item => item.id !== id);
    }
  }
  renderCart();
  updateCartBadge();
  updateCartDropdown();
};
window.removeFromCart = function(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
  updateCartBadge();
  updateCartDropdown();
};

// Contact Form Submission (demo)
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for contacting us!');
  this.reset();
});

// Login Form Submission (demo)
document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Logged in (demo)!');
  this.reset();
});

// Place Order (demo)
document.getElementById('place-order-btn').addEventListener('click', function() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  alert('Order placed! (demo)');
  cart = [];
  renderCart();
  updateCartBadge();
  updateCartDropdown();
});

// Orders List (demo)
document.getElementById('orders-list').innerHTML = '<p>No orders yet. (demo)</p>';

// On page load, initialize dropdown
updateCartDropdown(); 