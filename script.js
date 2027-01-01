
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a link
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Light Simulator
const brightness = document.getElementById("brightness");
const temperature = document.getElementById("temperature");
const brightnessValue = document.getElementById("brightnessValue");
const temperatureValue = document.getElementById("temperatureValue");
const lampGlow = document.getElementById("lampGlow");

function updateLamp() {
  const light = Number(brightness.value);
  const warmth = Number(temperature.value);

  // Brightness update
  brightnessValue.textContent = `${light}%`;
  lampGlow.style.opacity = light / 100;

  // Light temperature update
  let color;
  let label;

  if (warmth < 35) {
    color = "#ffb85c";
    label = "Warm";
  } else if (warmth < 70) {
    color = "#fff0c9";
    label = "Neutral";
  } else {
    color = "#d9e8ff";
    label = "Cool";
  }

  temperatureValue.textContent = label;
  lampGlow.style.background = color;
}

// Listen for slider changes
brightness.addEventListener("input", updateLamp);
temperature.addEventListener("input", updateLamp);

// Initial lamp settings
updateLamp();

// Dark / Light Theme
const themeToggle = document.getElementById("themeToggle");

// Restore saved theme
const savedTheme = localStorage.getItem("morrow-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeToggle.textContent = "☀";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");

  themeToggle.textContent = isDark ? "☀" : "☾";

  localStorage.setItem(
    "morrow-theme",
    isDark ? "dark" : "light"
  );
});

// Shopping Cart
const cartToggle = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const addToCart = document.getElementById("addToCart");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

const product = {
  name: "Morrow One",
  price: 4999
};

let quantity = Number(localStorage.getItem("morrow-cart")) || 0;

// Open and close cart
cartToggle.addEventListener("click", () => {
  cartPanel.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("open");
});

// Add product
addToCart.addEventListener("click", () => {
  quantity++;
  updateCart();
  cartPanel.classList.add("open");
});

// Update cart display
function updateCart() {
  cartCount.textContent = quantity;
  cartTotal.textContent = (product.price * quantity).toLocaleString("en-IN");

  localStorage.setItem("morrow-cart", quantity);

  if (quantity === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  cartItems.innerHTML = `
    <div class="cart-item">
      <div>
        <h4>${product.name}</h4>
        <p>₹${product.price.toLocaleString("en-IN")} each</p>
      </div>

      <div class="cart-actions">
        <button id="decreaseQty" aria-label="Decrease quantity">−</button>
        <span>${quantity}</span>
        <button id="increaseQty" aria-label="Increase quantity">+</button>
        <button class="remove-item" id="removeItem">✕</button>
      </div>
    </div>
  `;

  document.getElementById("increaseQty").onclick = () => {
    quantity++;
    updateCart();
  };

  document.getElementById("decreaseQty").onclick = () => {
    quantity = Math.max(0, quantity - 1);
    updateCart();
  };

  document.getElementById("removeItem").onclick = () => {
    quantity = 0;
    updateCart();
  };
}

// Demo checkout
checkoutBtn.addEventListener("click", () => {
  if (quantity === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Thanks for choosing Morrow! Demo checkout only.");
});

// Load saved cart
updateCart();
