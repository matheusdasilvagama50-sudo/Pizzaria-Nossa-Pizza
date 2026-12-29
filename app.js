/* =========================================
   NOSSA PIZZA — APP.JS
   Sistema de cardápio e carrinho
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     PRODUTOS
  ========================================= */

  const products = [
    {
      id: 1,
      name: "Pizza Calabresa",
      category: "tradicionais",
      description: "Molho especial, mussarela, calabresa e cebola.",
      price: 39.90,
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=85",
      badge: "MAIS PEDIDA"
    },
    {
      id: 2,
      name: "Pizza Margherita",
      category: "tradicionais",
      description: "Mussarela, tomate fresco, manjericão e molho especial.",
      price: 42.90,
      image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=85",
      badge: ""
    },
    {
      id: 3,
      name: "Pizza Pepperoni",
      category: "especiais",
      description: "Mussarela especial, pepperoni e molho artesanal.",
      price: 49.90,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=85",
      badge: "ESPECIAL"
    },
    {
      id: 4,
      name: "Quatro Queijos",
      category: "especiais",
      description: "Uma combinação deliciosa de quatro queijos.",
      price: 47.90,
      image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=700&q=85",
      badge: ""
    },
    {
      id: 5,
      name: "Chocolate",
      category: "doces",
      description: "Chocolate cremoso e uma massa deliciosa.",
      price: 44.90,
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=85",
      badge: "DOCE"
    },
    {
      id: 6,
      name: "Romeu e Julieta",
      category: "doces",
      description: "A combinação perfeita de queijo e goiabada.",
      price: 45.90,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85",
      badge: ""
    },
    {
      id: 7,
      name: "Refrigerante",
      category: "bebidas",
      description: "Bebida gelada para acompanhar sua pizza.",
      price: 8.00,
      image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=700&q=85",
      badge: ""
    },
    {
      id: 8,
      name: "Suco Natural",
      category: "bebidas",
      description: "Uma bebida refrescante para acompanhar seu pedido.",
      price: 10.00,
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85",
      badge: ""
    }
  ];

  /* =========================================
     ELEMENTOS
  ========================================= */

  const productsGrid = document.getElementById("productsGrid");
  const categoriesContainer = document.getElementById("menuCategories");

  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");

  const cartItemsContainer = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const floatingCartCount = document.getElementById("floatingCartCount");

  const cartSubtotal = document.getElementById("cartSubtotal");

  const openCartButton = document.getElementById("openCart");
  const floatingCartButton = document.getElementById("floatingCart");
  const closeCartButton = document.getElementById("closeCart");

  const checkoutButton = document.getElementById("checkoutButton");

  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");

  const mobileMenuButton = document.getElementById("mobileMenuButton");
  const navigation = document.getElementById("navigation");

  const orderNotes = document.getElementById("orderNotes");

  let cart = [];
  let activeCategory = "todos";
  let toastTimeout;

  /* =========================================
     UTILIDADES
  ========================================= */

  function formatMoney(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function showToast(message) {
    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  /* =========================================
     RENDERIZAÇÃO DO CARDÁPIO
  ========================================= */

  function renderProducts() {

    const filteredProducts = activeCategory === "todos"
      ? products
      : products.filter(product => product.category === activeCategory);

    productsGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
      productsGrid.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="pizza"></i>
          <strong>Nenhum produto encontrado</strong>
          <p>Em breve teremos novidades!</p>
        </div>
      `;

      refreshIcons();
      return;
    }

    filteredProducts.forEach((product, index) => {

      const card = document.createElement("article");

      card.className = "product-card";
      card.style.animationDelay = `${index * 70}ms`;

      card.innerHTML = `
        <div class="product-image-container">

          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >

          ${
            product.badge
              ? `<span class="product-badge">${product.badge}</span>`
              : ""
          }

        </div>

        <div class="product-info">

          <h3>${product.name}</h3>

          <p>${product.description}</p>

          <div class="product-bottom">

            <span class="product-price">
              ${formatMoney(product.price)}
            </span>

            <button
              class="product-add-button"
              data-add="${product.id}"
              aria-label="Adicionar ${product.name} ao carrinho"
            >
              <i data-lucide="plus"></i>
            </button>

          </div>

        </div>
      `;

      productsGrid.appendChild(card);
    });

    refreshIcons();
  }

  /* =========================================
     CATEGORIAS
  ========================================= */

  categoriesContainer.addEventListener("click", event => {

    const button = event.target.closest(".category-button");

    if (!button) return;

    const category = button.dataset.category;

    if (!category) return;

    activeCategory = category;

    document.querySelectorAll(".category-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    renderProducts();

  });

  /* =========================================
     ADICIONAR PRODUTO
  ========================================= */

  productsGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const productId = Number(button.dataset.add);

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    updateCart();

    showToast(`${product.name} adicionado ao pedido!`);

    button.style.transform = "scale(.85)";

    setTimeout(() => {
      button.style.transform = "";
    }, 180);

  });

  /* =========================================
     ATUALIZAR CARRINHO
  ========================================= */

  function updateCart() {

    const totalQuantity = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );

    const subtotal = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    cartCount.textContent = totalQuantity;
    floatingCartCount.textContent = totalQuantity;

    cartSubtotal.textContent = formatMoney(subtotal);

    renderCartItems();

  }

  /* =========================================
     RENDERIZAR ITENS DO CARRINHO
  ========================================= */

  function renderCartItems() {

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="shopping-bag"></i>

          <strong>Sua sacola está vazia</strong>

          <p>Escolha uma pizza deliciosa para começar!</p>
        </div>
      `;

      refreshIcons();
      return;
    }

    cart.forEach(item => {

      const cartItem = document.createElement("div");

      cartItem.className = "cart-item";

      cartItem.innerHTML = `
        <img
          src="${item.image}"
          alt="${item.name}"
        >

        <div class="cart-item-info">

          <h4>${item.name}</h4>

          <p>${formatMoney(item.price * item.quantity)}</p>

          <div class="cart-item-controls">

            <button
              data-decrease="${item.id}"
              aria-label="Diminuir quantidade"
            >
              <i data-lucide="minus"></i>
            </button>

            <span>${item.quantity}</span>

            <button
              data-increase="${item.id}"
              aria-label="Aumentar quantidade"
            >
              <i data-lucide="plus"></i>
            </button>

          </div>

        </div>
      `;

      cartItemsContainer.appendChild(cartItem);

    });

    refreshIcons();
  }

  /* =========================================
     CONTROLES DO CARRINHO
  ========================================= */

  cartItemsContainer.addEventListener("click", event => {

    const increaseButton = event.target.closest("[data-increase]");
    const decreaseButton = event.target.closest("[data-decrease]");

    if (increaseButton) {

      const id = Number(increaseButton.dataset.increase);

      const item = cart.find(product => product.id === id);

      if (item) {
        item.quantity++;
      }

      updateCart();
      return;
    }

    if (decreaseButton) {

      const id = Number(decreaseButton.dataset.decrease);

      const item = cart.find(product => product.id === id);

      if (!item) return;

      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
      }

      updateCart();
    }

  });

  /* =========================================
     ABRIR E FECHAR CARRINHO
  ========================================= */

  function openCart() {

    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");

    document.body.classList.add("cart-open");

  }

  function closeCart() {

    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");

    document.body.classList.remove("cart-open");

  }

  openCartButton.addEventListener("click", openCart);

  floatingCartButton.addEventListener("click", openCart);

  closeCartButton.addEventListener("click", closeCart);

  cartBackdrop.addEventListener("click", closeCart);

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeCart();
      navigation.classList.remove("open");
    }

  });

  /* =========================================
     CHECKOUT
  ========================================= */

  checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
      showToast("Adicione algum produto primeiro!");
      return;
    }

    showToast("O WhatsApp será configurado após recebermos os contatos da pizzaria.");

  });

  /* =========================================
     MENU MOBILE
  ========================================= */

  mobileMenuButton.addEventListener("click", () => {

    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    mobileMenuButton.innerHTML = isOpen
      ? '<i data-lucide="x"></i>'
      : '<i data-lucide="menu"></i>';

    mobileMenuButton.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );

    refreshIcons();

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("open");

      mobileMenuButton.innerHTML = '<i data-lucide="menu"></i>';

      refreshIcons();

    });

  });

  /* =========================================
     ANIMAÇÕES DE ENTRADA
  ========================================= */

  const revealElements = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("revealed");

          revealObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("revealed");
    });

  }

  /* =========================================
     NAVEGAÇÃO ATIVA
  ========================================= */

  const sections = document.querySelectorAll(
    "main section[id], #inicio"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const sectionId = entry.target.id;

        document.querySelectorAll(".nav-link").forEach(link => {

          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${sectionId}`
          );

        });

      });

    }, {
      rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }

  /* =========================================
     INICIALIZAÇÃO
  ========================================= */

  renderProducts();

  updateCart();

  refreshIcons();

});
