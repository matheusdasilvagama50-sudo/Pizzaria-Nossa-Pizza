// ==========================================
// NOSSA PIZZA - SISTEMA DO CARDÁPIO
// ==========================================

// PRODUTOS DEMONSTRATIVOS
// Os preços e produtos serão atualizados
// quando recebermos o cardápio oficial.

const products = [

  {
    id: 1,
    name: "Calabresa",
    category: "Tradicionais",
    description: "Calabresa fatiada, cebola e muçarela derretida.",
    price: 39.90,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80",
    tag: "CLÁSSICA"
  },

  {
    id: 2,
    name: "Margherita",
    category: "Tradicionais",
    description: "Muçarela, tomate fresco e manjericão.",
    price: 42.90,
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 3,
    name: "Pepperoni",
    category: "Especiais",
    description: "Pepperoni especial e uma generosa camada de queijo.",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80",
    tag: "QUERIDINHA"
  },

  {
    id: 4,
    name: "Quatro Queijos",
    category: "Especiais",
    description: "Uma combinação cremosa de quatro queijos.",
    price: 48.90,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 5,
    name: "Chocolate",
    category: "Doces",
    description: "Chocolate cremoso para adoçar seu momento.",
    price: 44.90,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",
    tag: "DOCE TENTAÇÃO"
  },

  {
    id: 6,
    name: "Romeu e Julieta",
    category: "Doces",
    description: "O encontro delicioso de queijo e goiabada.",
    price: 43.90,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 7,
    name: "Refrigerante",
    category: "Bebidas",
    description: "Bebida gelada para acompanhar sua pizza.",
    price: 8.00,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 8,
    name: "Suco Natural",
    category: "Bebidas",
    description: "Uma opção refrescante para seu pedido.",
    price: 9.00,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=80"
  }

];


// ==========================================
// CONFIGURAÇÕES
// ==========================================

const money = value => {

  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

};

let cart = [];


// ==========================================
// ELEMENTOS
// ==========================================

const grid = document.getElementById("productGrid");

const cartDrawer = document.getElementById("cartDrawer");

const overlay = document.getElementById("cartOverlay");


// ==========================================
// MOSTRAR PRODUTOS
// ==========================================

function renderProducts(category = "Todas") {

  const list = category === "Todas"
    ? products
    : products.filter(product => product.category === category);

  grid.innerHTML = list.map(product => `

    <article class="product-card">

      <div class="product-image">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        ${
          product.tag
            ? `<span class="product-tag">${product.tag}</span>`
            : ""
        }

      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.category.toUpperCase()}
        </span>

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <div class="product-bottom">

          <span class="price">

            ${money(product.price)}

            <small>Preço demonstrativo</small>

          </span>

          <button
            class="add-btn"
            data-add="${product.id}"
            aria-label="Adicionar ${product.name}"
          >
            +
          </button>

        </div>

      </div>

    </article>

  `).join("");

}


// ==========================================
// ADICIONAR AO CARRINHO
// ==========================================

function addToCart(id) {

  const product = products.find(
    product => product.id === id
  );

  if (!product) return;

  const existing = cart.find(
    item => item.id === id
  );

  if (existing) {

    existing.qty++;

  } else {

    cart.push({
      ...product,
      qty: 1
    });

  }

  renderCart();

  showToast(`${product.name} adicionado à sacola!`);

}


// ==========================================
// ALTERAR QUANTIDADE
// ==========================================

function changeQty(id, amount) {

  const item = cart.find(
    product => product.id === id
  );

  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {

    cart = cart.filter(
      product => product.id !== id
    );

  }

  renderCart();

}


// ==========================================
// ATUALIZAR CARRINHO
// ==========================================

function renderCart() {

  const count = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  document.getElementById("cartCount").textContent = count;

  document.getElementById("cartHeadingCount").textContent =
    `(${count})`;

  document.getElementById("cartTotal").textContent =
    money(total);


  const container = document.getElementById("cartItems");


  if (cart.length === 0) {

    container.innerHTML = `

      <div class="empty-cart">

        <span>🍕</span>

        <b>Sua sacola está vazia</b>

        <small>Escolha uma delícia no cardápio.</small>

      </div>

    `;

    return;

  }


  container.innerHTML = cart.map(item => `

    <div class="cart-row">

      <img
        src="${item.image}"
        alt="${item.name}"
      >

      <div class="cart-row-main">

        <b>${item.name}</b>

        <small>${money(item.price)} cada</small>

      </div>

      <div class="qty">

        <button
          data-minus="${item.id}"
          aria-label="Diminuir quantidade"
        >
          −
        </button>

        <span>${item.qty}</span>

        <button
          data-plus="${item.id}"
          aria-label="Aumentar quantidade"
        >
          +
        </button>

      </div>

    </div>

  `).join("");

}


// ==========================================
// ABRIR E FECHAR CARRINHO
// ==========================================

function openCart() {

  cartDrawer.classList.add("open");

  overlay.classList.add("open");

  document.body.style.overflow = "hidden";

}


function closeCart() {

  cartDrawer.classList.remove("open");

  overlay.classList.remove("open");

  document.body.style.overflow = "";

}


document.getElementById("cartOpen")
  .addEventListener("click", openCart);


document.getElementById("cartClose")
  .addEventListener("click", closeCart);


overlay.addEventListener("click", closeCart);


document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeCart();

  }

});


// ==========================================
// NOTIFICAÇÃO
// ==========================================

let toastTimer;

function showToast(message) {

  const toast = document.getElementById("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 1900);

}


// ==========================================
// FILTROS DE CATEGORIAS
// ==========================================

document.getElementById("categoryTabs")
  .addEventListener("click", event => {

    const button = event.target.closest("[data-category]");

    if (!button) return;

    document.querySelectorAll(".category")
      .forEach(element => {

        element.classList.remove("active");

      });

    button.classList.add("active");

    renderProducts(button.dataset.category);

  });


// ==========================================
// BOTÕES DE ADICIONAR
// ==========================================

grid.addEventListener("click", event => {

  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(Number(button.dataset.add));

});


// ==========================================
// QUANTIDADES DO CARRINHO
// ==========================================

document.getElementById("cartItems")
  .addEventListener("click", event => {

    const minus = event.target.closest("[data-minus]");

    const plus = event.target.closest("[data-plus]");

    if (minus) {

      changeQty(Number(minus.dataset.minus), -1);

    }

    if (plus) {

      changeQty(Number(plus.dataset.plus), 1);

    }

  });


// ==========================================
// MENU MOBILE
// ==========================================

document.getElementById("menuToggle")
  .addEventListener("click", () => {

    document.getElementById("nav")
      .classList.toggle("open");

  });


document.querySelectorAll(".nav a")
  .forEach(link => {

    link.addEventListener("click", () => {

      document.getElementById("nav")
        .classList.remove("open");

    });

  });


// ==========================================
// FINALIZAR PEDIDO
// ==========================================

document.getElementById("checkout")
  .addEventListener("click", () => {

    if (cart.length === 0) {

      showToast("Adicione um produto antes de continuar.");

      return;

    }

    showToast(
      "Carrinho pronto! O WhatsApp será configurado depois."
    );

  });


// ==========================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ==========================================

const observer = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.12
  }

);


document.querySelectorAll(
  ".section-heading, .product-card, .offer-content, .about-copy, .closing"
).forEach(element => {

  element.classList.add("reveal");

  observer.observe(element);

});


// ==========================================
// INICIALIZAÇÃO
// ==========================================

renderProducts();

renderCart();

console.log("🍕 Nossa Pizza carregada com sucesso!");

