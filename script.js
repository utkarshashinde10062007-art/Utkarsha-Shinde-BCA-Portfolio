// Portfolio contact demo
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    status.textContent = "Thanks! This demo form is ready to connect to a backend.";
    contactForm.reset();
  });
}

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.style.display = navLinks.style.display === "flex" ? "" : "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.position = "absolute";
    navLinks.style.top = "68px";
    navLinks.style.right = "4%";
    navLinks.style.padding = "18px";
    navLinks.style.background = "white";
    navLinks.style.borderRadius = "14px";
    navLinks.style.boxShadow = "0 15px 35px rgba(0,0,0,.12)";
  });
}

// E-commerce filters
const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product");
filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(f => f.classList.remove("active"));
    filter.classList.add("active");
    const value = filter.dataset.filter;
    products.forEach(product => {
      product.style.display = value === "all" || product.dataset.category === value ? "flex" : "none";
    });
  });
});

// E-commerce cart
let cart = [];
const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function openCart() {
  if (!cartPanel) return;
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}
function hideCart() {
  if (!cartPanel) return;
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}
function renderCart() {
  if (!cartItems) return;
  cartCount.textContent = cart.length;
  if (!cart.length) {
    cartItems.innerHTML = '<p class="muted">Your cart is empty.</p>';
    cartTotal.textContent = "₹0";
    return;
  }
  cartItems.innerHTML = cart.map((item, i) =>
    `<div class="cart-item"><div><b>${item.name}</b><br><small>₹${item.price}</small></div><button class="remove-item" data-index="${i}">Remove</button></div>`
  ).join("");
  cartTotal.textContent = "₹" + cart.reduce((sum, item) => sum + item.price, 0).toLocaleString("en-IN");
  document.querySelectorAll(".remove-item").forEach(btn => {
    btn.addEventListener("click", () => {
      cart.splice(Number(btn.dataset.index), 1);
      renderCart();
    });
  });
}
document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    cart.push({name: btn.dataset.name, price: Number(btn.dataset.price)});
    renderCart();
    openCart();
  });
});
if (cartBtn) cartBtn.addEventListener("click", openCart);
if (closeCart) closeCart.addEventListener("click", hideCart);
if (overlay) overlay.addEventListener("click", hideCart);

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (!cart.length) return alert("Your cart is empty.");
    alert("Demo checkout successful! Connect a payment gateway for a real store.");
    cart = [];
    renderCart();
    hideCart();
  });
}
