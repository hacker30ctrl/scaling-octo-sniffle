const products = [
  { 
    id: 1, 
    name: "Smartphone", 
    price: 499, 
    category: "electronics", 
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80" 
  },
  { 
    id: 2, 
    name: "Headphones", 
    price: 79, 
    category: "electronics", 
    img: "https://images.unsplash.com/photo-1518445681473-7d1a2b4d2d6e?auto=format&fit=crop&w=400&q=80" 
  },
  { 
    id: 3, 
    name: "T-Shirt", 
    price: 25, 
    category: "fashion", 
    img: "https://images.unsplash.com/photo-1520975918313-60f58ef4f3f2?auto=format&fit=crop&w=400&q=80" 
  },
  { 
    id: 4, 
    name: "Sneakers", 
    price: 99, 
    category: "fashion", 
    img: "https://images.unsplash.com/photo-1606813902779-9ce7f3d2e0e6?auto=format&fit=crop&w=400&q=80" 
  },
  { 
    id: 5, 
    name: "Sofa", 
    price: 899, 
    category: "home", 
    img: "https://images.unsplash.com/photo-1616628182509-35fbc3750084?auto=format&fit=crop&w=400&q=80" 
  },
  { 
    id: 6, 
    name: "Table Lamp", 
    price: 45, 
    category: "home", 
    img: "https://images.unsplash.com/photo-1606814007093-1a2c52f3da88?auto=format&fit=crop&w=400&q=80" 
  }
];
const productList = document.getElementById("productList");
const filterSelect = document.getElementById("filter");
const sortSelect = document.getElementById("sort");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartSection = document.getElementById("cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(list) {
  productList.innerHTML = "";

  list.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p><strong>$${product.price}</strong></p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}
function applyFilters() {
  let filtered = [...products];
  const filterValue = filterSelect.value;
  if (filterValue !== "all") {
    filtered = filtered.filter(p => p.category === filterValue);
  }
  const sortValue = sortSelect.value;
  if (sortValue === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortValue === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProducts(filtered);
}
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCart();
  showToast(`${product.name} added to cart ✅`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
  showToast(`Item removed ❌`);
}

function changeQuantity(id, change) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    saveCart();
    updateCart();
  }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCart();
  showToast("Cart cleared 🛒");
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - $${item.price} x ${item.quantity}
      <div>
        <button onclick="changeQuantity(${item.id}, -1)">➖</button>
        <button onclick="changeQuantity(${item.id}, 1)">➕</button>
        <button onclick="removeFromCart(${item.id})">❌</button>
      </div>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total.toFixed(2);
  if (cart.length > 0) {
    if (!document.getElementById("clearCartBtn")) {
      const clearBtn = document.createElement("button");
      clearBtn.id = "clearCartBtn";
      clearBtn.textContent = "Clear Cart";
      clearBtn.onclick = clearCart;
      cartSection.appendChild(clearBtn);
    }
  } else {
    const clearBtn = document.getElementById("clearCartBtn");
    if (clearBtn) clearBtn.remove();
  }
}
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.background = "#5bb627";
  toast.style.color = "#fff";
  toast.style.padding = "10px 15px";
  toast.style.borderRadius = "6px";
  toast.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
  toast.style.zIndex = "1000";
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2000);
}
filterSelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);
applyFilters();
updateCart();
