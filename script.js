// Datos de productos base (puedes editar nombres/precios a gusto)
const products = [
  {
    id: 1,
    name: "Buzo Oversize Con Flow",
    price: 24999,
  },
  {
    id: 2,
    name: "Remera Essentials Street",
    price: 12999,
  },
  {
    id: 3,
    name: "Jogger Street Black",
    price: 19999,
  },
  {
    id: 4,
    name: "Campera Urban Layer",
    price: 34999,
  },
  {
    id: 5,
    name: "Hoodie Minimal Logo",
    price: 27999,
  },
  {
    id: 6,
    name: "Pantalón Cargo Dark",
    price: 22999,
  },
];

// Seleccionamos algunos como destacados (por ejemplo, los primeros 3)
const featuredIds = [1, 4, 5];

// Estado simple del carrito
let cart = [];

/**
 * Formatea un número a formato de precio en pesos.
 */
function formatPrice(value) {
  return "$" + value.toLocaleString("es-AR");
}

/**
 * Renderiza los productos de la colección general.
 */
function renderProducts() {
  const productsGrid = document.getElementById("productsGrid");
  productsGrid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        Foto ${product.id}
      </div>
      <h3 class="product-name">${product.name}</h3>
      <p class="product-price">${formatPrice(product.price)}</p>
      <div class="product-actions">
        <button class="btn-primary" data-add-to-cart="${product.id}">
          Agregar al carrito
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });
}

/**
 * Renderiza los productos destacados.
 */
function renderFeatured() {
  const featuredGrid = document.getElementById("featuredGrid");
  featuredGrid.innerHTML = "";

  products
    .filter((p) => featuredIds.includes(p.id))
    .forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card featured";

      card.innerHTML = `
        <div class="product-image">
          Destacado
        </div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
        <div class="product-actions">
          <button class="btn-primary" data-add-to-cart="${product.id}">
            Agregar al carrito
          </button>
        </div>
      `;

      featuredGrid.appendChild(card);
    });
}

/**
 * Agrega un producto al carrito (o aumenta cantidad si ya existe).
 */
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
}

/**
 * Calcula el total del carrito.
 */
function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/**
 * Actualiza el contador del carrito y la lista de ítems visualmente.
 */
function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  // Contador de ítems (suma de cantidades)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Lista de ítems
  cartItems.innerHTML = "";
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <span>${item.name} x${item.quantity}</span>
      <span>${formatPrice(item.price * item.quantity)}</span>
    `;
    cartItems.appendChild(li);
  });

  // Total
  cartTotal.textContent = formatPrice(getCartTotal());
}

/**
 * Abre el panel lateral del carrito.
 */
function openCart() {
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("cartOverlay").classList.add("visible");
}

/**
 * Cierra el panel lateral del carrito.
 */
function closeCart() {
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("visible");
}

/**
 * Habilita el comportamiento de scroll suave para los enlaces del menú
 * y el botón "Ver colección".
 */
function setupSmoothScroll() {
  // Enlaces del menú
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }

      // Cerrar menú mobile si está abierto
      const nav = document.querySelector(".nav");
      nav.classList.remove("open");
    });
  });

  // Botón hero
  document
    .querySelectorAll("[data-scroll-target]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const targetId = button.getAttribute("data-scroll-target");
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
}

/**
 * Validación simple del formulario de contacto.
 */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Limpiamos mensajes iniciales
    statusEl.textContent = "";
    clearErrors();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    let valid = true;

    if (!name) {
      showError("name", "Por favor ingresá tu nombre.");
      valid = false;
    }

    if (!email || !validateEmail(email)) {
      showError("email", "Ingresá un email válido.");
      valid = false;
    }

    if (!message) {
      showError("message", "Escribí tu mensaje.");
      valid = false;
    }

    if (!valid) return;

    // Simulamos envío exitoso
    statusEl.textContent = "Mensaje enviado con éxito (simulado). ¡Gracias!";
    form.reset();
  });
}

/**
 * Muestra un mensaje de error debajo del campo indicado.
 */
function showError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

/**
 * Limpia todos los mensajes de error.
 */
function clearErrors() {
  document.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
}

/**
 * Valida un email de forma simple.
 */
function validateEmail(email) {
  // Regex simple para validación básica
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}

/**
 * Configura listeners globales:
 * - Botones de "Agregar al carrito"
 * - Apertura/cierre del panel de carrito
 * - Menú mobile
 * - Checkout
 */
function setupGlobalListeners() {
  // Delegación para botones de "Agregar al carrito"
  document.body.addEventListener("click", (e) => {
    const addToCartBtn = e.target.closest("[data-add-to-cart]");
    if (addToCartBtn) {
      const id = Number(addToCartBtn.getAttribute("data-add-to-cart"));
      addToCart(id);
    }
  });

  // Abrir carrito
  document.getElementById("cartBtn").addEventListener("click", openCart);

  // Cerrar carrito
  document.getElementById("cartClose").addEventListener("click", closeCart);
  document
    .getElementById("cartOverlay")
    .addEventListener("click", closeCart);

  // Menú mobile
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.querySelector(".nav");
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Checkout simulado
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }
    alert(
      "Gracias por tu compra (simulada). Con Flow pronto será 100% funcional 😉"
    );
    cart = [];
    updateCartUI();
    closeCart();
  });
}

/**
 * Inicializa la página una vez que el DOM está listo.
 */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderFeatured();
  updateCartUI();
  setupSmoothScroll();
  setupContactForm();
  setupGlobalListeners();
});
