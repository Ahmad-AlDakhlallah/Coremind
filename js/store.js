const API_PRODUCTS = "https://fakestoreapi.com/products";
const API_CATEGORIES = "https://fakestoreapi.com/products/categories";

if (window.self !== window.top) {
  document.documentElement.classList.add("store-preview-mode");
  document.body.classList.add("store-preview-mode");
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}
const PAGE_SIZE = 8;
const CART_KEY = "coremind-cart";
const VIEW_KEY = "coremind-store-view";

const storeTranslations = {
  en: {
    navHome: "Home", navStore: "Store", navLegal: "Legal",
    marketLabel: "COREMIND MARKET",
    storeTitle: "Products for modern living.",
    storeDescription: "Thoughtfully selected essentials, from everyday technology to personal accessories.",
    searchLabel: "Search products", searchPlaceholder: "Search products",
    categoryLabel: "Filter by category", allCategories: "All Categories",
    sortLabel: "Sort by price", featured: "Featured", priceAsc: "Price: Low to High", priceDesc: "Price: High to Low",
    loadingProducts: "Loading products...", loadingCategories: "Loading categories...",
    couldNotLoad: "Could not load products", tryAgain: "Try again",
    connectionError: "Please check your connection and try again.",
    noProducts: "No products found", noProductsDescription: "Try a different search or clear the active filters.",
    clearFilters: "Clear filters", showing: "Showing", of: "of", products: "products",
    previous: "Previous", next: "Next",
    viewDetails: "View details", addToCart: "Add to Cart", added: "Added",
    cartSelection: "Your selection", cartTitle: "Shopping Cart", subtotal: "Subtotal",
    continueShopping: "Continue Shopping", cartEmpty: "Your cart is empty",
    cartEmptyDescription: "Add a product to get started.", remove: "Remove", each: "each",
    decreaseQuantity: "Decrease quantity", increaseQuantity: "Increase quantity",
    gridView: "Grid view", listView: "List view", openCart: "Open cart",
    closeCart: "Close cart", closeDetails: "Close product details",
    footerDescription: "Thoughtful design and modern engineering for ambitious digital products.",
    removeConfirmTitle: "Remove this product?",
    removeConfirmDescription: "This item will be removed from your cart.",
    cancel: "Cancel", confirmRemove: "Remove",
    privacyPolicy: "Privacy Policy", terms: "Terms and Conditions", rights: "All rights reserved."
  },
  ar: {
    navHome: "الرئيسية", navStore: "المتجر", navLegal: "القانونية",
    marketLabel: "سوق كور مايند",
    storeTitle: "منتجات للحياة العصرية.",
    storeDescription: "اختيارات مدروسة ومستلزمات عملية، من التكنولوجيا اليومية إلى الإكسسوارات الشخصية.",
    searchLabel: "البحث عن المنتجات", searchPlaceholder: "ابحث عن المنتجات",
    categoryLabel: "تصفية حسب الفئة", allCategories: "كل الفئات",
    sortLabel: "ترتيب حسب السعر", featured: "حسب السعر", priceAsc: "السعر: من الأقل إلى الأعلى", priceDesc: "السعر: من الأعلى إلى الأقل",
    loadingProducts: "جارٍ تحميل المنتجات...", loadingCategories: "جارٍ تحميل الفئات...",
    couldNotLoad: "تعذر تحميل المنتجات", tryAgain: "حاول مرة أخرى",
    connectionError: "يرجى التحقق من اتصالك والمحاولة مرة أخرى.",
    noProducts: "لم يتم العثور على منتجات", noProductsDescription: "جرّب بحثًا مختلفًا أو امسح عوامل التصفية النشطة.",
    clearFilters: "مسح عوامل التصفية", showing: "عرض", of: "من", products: "منتجات",
    previous: "السابق", next: "التالي",
    viewDetails: "عرض التفاصيل", addToCart: "أضف إلى السلة", added: "تمت الإضافة",
    cartSelection: "اختيارك", cartTitle: "سلة التسوق", subtotal: "الإجمالي الفرعي",
    continueShopping: "متابعة التسوق", cartEmpty: "سلتك فارغة",
    cartEmptyDescription: "أضف منتجًا للبدء.", remove: "إزالة", each: "للوحدة",
    decreaseQuantity: "تقليل الكمية", increaseQuantity: "زيادة الكمية",
    gridView: "عرض شبكي", listView: "عرض قائمة", openCart: "فتح السلة",
    closeCart: "إغلاق السلة", closeDetails: "إغلاق تفاصيل المنتج",
    footerDescription: "تصميم مدروس وهندسة حديثة للمنتجات الرقمية الطموحة.",
    removeConfirmTitle: "هل تريد إزالة هذا المنتج؟",
    removeConfirmDescription: "سيتم إزالة هذا المنتج من سلتك.",
    cancel: "إلغاء", confirmRemove: "إزالة",
    privacyPolicy: "سياسة الخصوصية", terms: "الشروط والأحكام", rights: "جميع الحقوق محفوظة."
  }
};

const categoryTranslations = {
  ar: {
    "electronics": "الإلكترونيات",
    "jewelery": "المجوهرات",
    "men's clothing": "ملابس رجالية",
    "women's clothing": "ملابس نسائية"
  }
};

const productsContainer = document.getElementById("store-products");
const categorySelect = document.getElementById("category-filter");
const sortSelect = document.getElementById("price-sort");
const searchInput = document.getElementById("store-search");
const resultsCount = document.getElementById("results-count");
const pagination = document.getElementById("pagination");
const gridViewButton = document.getElementById("grid-view");
const listViewButton = document.getElementById("list-view");
const productDialog = document.getElementById("product-dialog");
const productDialogContent = document.getElementById("product-dialog-content");
const cartDialog = document.getElementById("cart-dialog");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const removeConfirmDialog = document.getElementById("remove-confirm-dialog");
const confirmRemoveButton = document.getElementById("confirm-remove-button");
const cancelRemoveButton = document.getElementById("cancel-remove-button");

let products = [];
let categories = [];
let currentPage = 1;
let searchQuery = "";
let searchTimer = null;
let cart = loadCart();
let dialogOpener = null;
let pendingRemoveProductId = null;
let removeConfirmOpener = null;

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(price);
}

let currentLanguage = localStorage.getItem("coremind-language") === "ar" ? "ar" : "en";

function translateCategory(category) {
  return currentLanguage === "ar" ? (categoryTranslations.ar[category] || category) : category;
}

function applyStoreLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  localStorage.setItem("coremind-language", language);
  const text = storeTranslations[language];

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (text[element.dataset.i18n]) element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = text[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll(".language-code").forEach((element) => {
    element.textContent = language === "ar" ? "AR" : "EN";
  });
  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.setAttribute("aria-label", language === "ar" ? "Switch to English" : "Switch to Arabic");
  });
  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.setAttribute("title", language === "ar" ? "التبديل إلى الإنجليزية" : "Switch to Arabic");
  });
  document.getElementById("cart-floating-button").setAttribute("aria-label", text.openCart);
  gridViewButton.setAttribute("aria-label", text.gridView);
  listViewButton.setAttribute("aria-label", text.listView);
  document.querySelector("[data-dialog-close=\"cart-dialog\"]")?.setAttribute("aria-label", text.closeCart);
  document.querySelector("[data-dialog-close=\"product-dialog\"]")?.setAttribute("aria-label", text.closeDetails);
  document.querySelector("[data-dialog-close=\"remove-confirm-dialog\"]")?.setAttribute("aria-label", text.cancel);
  document.title = language === "ar" ? "المتجر - كور مايند" : "Store - CoreMind";

  if (categories.length) {
    populateCategories();
    renderStore();
    updateCartUI();
  }
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((item) => Number.isInteger(item.id) && item.quantity > 0) : [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("coremind-theme", theme);
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  });
}

function openDialog(dialog, opener) {
  dialogOpener = opener || document.activeElement;
  dialog.showModal();
  document.body.classList.add("dialog-open");
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
});

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
});

document.querySelectorAll(".language-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    applyStoreLanguage(document.documentElement.lang === "ar" ? "en" : "ar");
  });
});

const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.getElementById("primary-navigation");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  primaryNavigation.classList.toggle("open", !open);
  document.body.classList.toggle("menu-open", !open);
});
primaryNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    primaryNavigation.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const header = document.getElementById("site-header");
let previousScrollY = window.scrollY;
let scrollTicking = false;
function updateHeader() {
  const currentScrollY = Math.max(window.scrollY, 0);
  header.classList.toggle("scrolled", currentScrollY > 8);
  if (currentScrollY > 120 && currentScrollY > previousScrollY + 4) {
    header.classList.add("header-hidden");
  } else if (currentScrollY < previousScrollY - 4 || currentScrollY <= 120) {
    header.classList.remove("header-hidden");
  }
  previousScrollY = currentScrollY;
  updateFloatingCartPosition();
  scrollTicking = false;
}

const cartFloatingButton = document.getElementById("cart-floating-button");
const storeFooter = document.querySelector(".site-footer");

function updateFloatingCartPosition() {
  if (!cartFloatingButton || !storeFooter) return;
  const footerRect = storeFooter.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const baseBottom = window.innerWidth <= 375 ? 14 : 24;
  const footerOverlap = Math.max(0, viewportHeight - footerRect.top);
  cartFloatingButton.style.bottom = `${baseBottom + footerOverlap}px`;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateHeader);
    scrollTicking = true;
  }
}, { passive: true });
window.addEventListener("resize", updateFloatingCartPosition);

document.getElementById("current-year").textContent = new Date().getFullYear();

function renderCategorySkeleton() {
  categorySelect.disabled = true;
  categorySelect.replaceChildren();
  categorySelect.append(createElement("option", "", storeTranslations[currentLanguage].loadingCategories));
}

function renderProductSkeletons() {
  productsContainer.replaceChildren();
  productsContainer.setAttribute("aria-busy", "true");
  resultsCount.textContent = storeTranslations[currentLanguage].loadingProducts;
  pagination.replaceChildren();
  for (let index = 0; index < 8; index += 1) {
    const card = createElement("article", "skeleton-card");
    card.append(createElement("div", "skeleton-image"));
    card.append(createElement("div", "skeleton-line"));
    card.append(createElement("div", "skeleton-line short"));
    productsContainer.append(card);
  }
}

async function loadStoreData() {
  renderCategorySkeleton();
  renderProductSkeletons();
  try {
    const [productResponse, categoryResponse] = await Promise.all([
      fetch(API_PRODUCTS),
      fetch(API_CATEGORIES)
    ]);
    if (!productResponse.ok || !categoryResponse.ok) throw new Error("API request failed");

    const [loadedProducts, loadedCategories] = await Promise.all([
      productResponse.json(),
      categoryResponse.json()
    ]);
    if (!Array.isArray(loadedProducts) || !Array.isArray(loadedCategories)) {
      throw new Error("Invalid API response");
    }

    products = loadedProducts;
    categories = loadedCategories;
    cart = cart.filter((cartItem) =>
      loadedProducts.some((product) => product.id === cartItem.id)
    );
    saveCart();
    populateCategories();
    updateCartUI();
    renderStore();
  } catch (error) {
    renderApiError();
  }
}

function populateCategories() {
  const selectedCategory = categorySelect.value || "all";
  categorySelect.replaceChildren();
  categorySelect.append(createElement("option", "", storeTranslations[currentLanguage].allCategories));
  categorySelect.options[0].value = "all";
  categories.forEach((category) => {
    const option = createElement("option", "", translateCategory(category));
    option.value = category;
    categorySelect.append(option);
  });
  if ([...categorySelect.options].some((option) => option.value === selectedCategory)) {
    categorySelect.value = selectedCategory;
  }
  categorySelect.disabled = false;
}

function renderApiError() {
  productsContainer.setAttribute("aria-busy", "false");
  productsContainer.replaceChildren();
  resultsCount.textContent = "";
  pagination.replaceChildren();
  categorySelect.replaceChildren();
  categorySelect.append(createElement("option", "", storeTranslations[currentLanguage].allCategories));
  categorySelect.options[0].value = "all";
  categorySelect.disabled = false;

  const state = createElement("div", "store-state");
  state.append(createElement("h2", "", storeTranslations[currentLanguage].couldNotLoad));
  state.append(createElement("p", "", storeTranslations[currentLanguage].connectionError));
  const retry = createElement("button", "button button-primary", storeTranslations[currentLanguage].tryAgain);
  retry.type = "button";
  retry.addEventListener("click", loadStoreData);
  state.append(retry);
  productsContainer.append(state);
}

function getProcessedProducts() {
  let processed = [...products];

  const category = categorySelect.value;
  if (category && category !== "all") {
    processed = processed.filter((product) => product.category === category);
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (normalizedQuery) {
    processed = processed.filter((product) =>
      String(product.title).toLowerCase().includes(normalizedQuery)
    );
  }

  const sort = sortSelect.value;
  if (sort === "asc") {
    processed.sort((first, second) => first.price - second.price);
  } else if (sort === "desc") {
    processed.sort((first, second) => second.price - first.price);
  }

  return processed;
}

function renderStore() {
  const processed = getProcessedProducts();
  const totalPages = Math.max(1, Math.ceil(processed.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, processed.length);
  const paginated = processed.slice(startIndex, endIndex);

  productsContainer.setAttribute("aria-busy", "false");
  productsContainer.replaceChildren();

  if (processed.length === 0) {
    resultsCount.textContent = `0 ${storeTranslations[currentLanguage].products}`;
    const state = createElement("div", "store-state");
    state.append(createElement("h2", "", storeTranslations[currentLanguage].noProducts));
    state.append(createElement("p", "", storeTranslations[currentLanguage].noProductsDescription));
    const clear = createElement("button", "button button-secondary", storeTranslations[currentLanguage].clearFilters);
    clear.type = "button";
    clear.addEventListener("click", clearFilters);
    state.append(clear);
    productsContainer.append(state);
  } else {
    const text = storeTranslations[currentLanguage];
    resultsCount.textContent = `${text.showing} ${startIndex + 1}-${endIndex} ${text.of} ${processed.length} ${text.products}`;
    paginated.forEach((product) => productsContainer.append(createProductCard(product)));
  }

  renderPagination(totalPages, processed.length);
}

function createProductCard(product) {
  const card = createElement("article", "store-product-card");
  card.setAttribute("data-product-id", String(product.id));

  const imageWrap = createElement("div", "product-image-wrap");
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.title;
  image.loading = "lazy";
  image.decoding = "async";
  imageWrap.append(image);

  const body = createElement("div", "product-card-body");
  body.append(createElement("p", "product-category", translateCategory(product.category)));
  body.append(createElement("h2", "", product.title));

  const footer = createElement("div", "product-card-footer");
  footer.append(createElement("span", "product-price", formatPrice(product.price)));
  const actions = createElement("div", "product-actions");

  const detailsButton = createElement("button", "product-action", "");
  detailsButton.type = "button";
  detailsButton.setAttribute("aria-label", `${storeTranslations[currentLanguage].viewDetails}: ${product.title}`);
  detailsButton.append(createIcon("details"));
  detailsButton.addEventListener("click", () => openProductDetails(product, detailsButton));

  const cartButton = createElement("button", "product-action primary", "");
  cartButton.type = "button";
  cartButton.setAttribute("aria-label", `${storeTranslations[currentLanguage].addToCart}: ${product.title}`);
  cartButton.append(createIcon("cart"));
  cartButton.addEventListener("click", () => addToCart(product, cartButton));

  actions.append(detailsButton, cartButton);
  footer.append(actions);
  body.append(footer);
  card.append(imageWrap, body);
  return card;
}

function createIcon(type) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");

  const elements = type === "cart"
    ? ["circle:9:20:1", "circle:18:20:1", "path:M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6"]
    : type === "check"
      ? ["path:M5 12l4 4L19 7"]
      : ["path:M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "circle:12:12:3"];

  elements.forEach((definition) => {
    const [name, ...values] = definition.split(":");
    const element = document.createElementNS("http://www.w3.org/2000/svg", name);
    if (name === "circle") {
      element.setAttribute("cx", values[0]);
      element.setAttribute("cy", values[1]);
      element.setAttribute("r", values[2]);
    } else {
      element.setAttribute("d", values.join(":"));
    }
    svg.append(element);
  });
  return svg;
}

function renderPagination(totalPages, resultCount) {
  pagination.replaceChildren();
  if (resultCount === 0) return;

  const previous = createElement("button", "page-button", storeTranslations[currentLanguage].previous);
  previous.type = "button";
  previous.disabled = currentPage === 1;
  previous.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderStore();
      document.getElementById("store-search").focus({ preventScroll: true });
      window.scrollTo({ top: document.querySelector(".store-toolbar").offsetTop - 100, behavior: "smooth" });
    }
  });
  pagination.append(previous);

  for (let page = 1; page <= totalPages; page += 1) {
    const pageButton = createElement("button", "page-button", String(page));
    pageButton.type = "button";
    if (page === currentPage) {
      pageButton.classList.add("active");
      pageButton.setAttribute("aria-current", "page");
    }
    pageButton.addEventListener("click", () => {
      currentPage = page;
      renderStore();
      window.scrollTo({ top: document.querySelector(".store-toolbar").offsetTop - 100, behavior: "smooth" });
    });
    pagination.append(pageButton);
  }

  const next = createElement("button", "page-button", storeTranslations[currentLanguage].next);
  next.type = "button";
  next.disabled = currentPage === totalPages;
  next.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage += 1;
      renderStore();
      window.scrollTo({ top: document.querySelector(".store-toolbar").offsetTop - 100, behavior: "smooth" });
    }
  });
  pagination.append(next);
}

function clearFilters() {
  searchInput.value = "";
  searchQuery = "";
  categorySelect.value = "all";
  sortSelect.value = "default";
  currentPage = 1;
  console.log("[search] running for \"\"");
  console.log("[filter] category = all");
  renderStore();
}

searchInput.addEventListener("input", () => {
  window.clearTimeout(searchTimer);
  const query = searchInput.value;
  searchTimer = window.setTimeout(() => {
    searchQuery = query;
    currentPage = 1;
    console.log(`[search] running for "${query}"`);
    renderStore();
  }, 300);
});

categorySelect.addEventListener("change", () => {
  currentPage = 1;
  console.log(`[filter] category = ${categorySelect.value}`);
  renderStore();
});

sortSelect.addEventListener("change", () => {
  currentPage = 1;
  renderStore();
});

function setView(view) {
  productsContainer.classList.toggle("grid-view", view === "grid");
  productsContainer.classList.toggle("list-view", view === "list");
  gridViewButton.setAttribute("aria-pressed", String(view === "grid"));
  listViewButton.setAttribute("aria-pressed", String(view === "list"));
  localStorage.setItem(VIEW_KEY, view);
}

gridViewButton.addEventListener("click", () => setView("grid"));
listViewButton.addEventListener("click", () => setView("list"));
setView(localStorage.getItem(VIEW_KEY) === "list" ? "list" : "grid");

function openProductDetails(product, opener) {
  productDialogContent.replaceChildren();

  const detail = createElement("div", "product-detail");
  const imageWrap = createElement("div", "product-detail-image");
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.title;
  imageWrap.append(image);

  const copy = createElement("div", "product-detail-copy");
  copy.append(createElement("p", "product-category", translateCategory(product.category)));
  const dialogTitle = createElement("h2", "product-dialog-title", product.title);
  dialogTitle.id = "product-dialog-title";
  copy.append(dialogTitle);
  copy.append(createElement("strong", "product-detail-price", formatPrice(product.price)));
  copy.append(createElement("p", "product-detail-description", product.description));
  const addButton = createElement("button", "button button-primary", storeTranslations[currentLanguage].addToCart);
  addButton.type = "button";
  addButton.addEventListener("click", () => addToCart(product, addButton));
  copy.append(addButton);

  detail.append(imageWrap, copy);
  productDialogContent.append(detail);
  openDialog(productDialog, opener);
}

function addToCart(product, button) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }
  saveCart();
  updateCartUI();
  console.log(`[cart] added product ${product.id}`);
  animateProductToCart(product, button);

  if (button) {
    button.classList.add("added");
    if (button.classList.contains("product-action")) {
      button.setAttribute("aria-label", storeTranslations[currentLanguage].added);
      button.replaceChildren(createIcon("check"));
    } else {
      button.textContent = storeTranslations[currentLanguage].added;
    }
    window.setTimeout(() => {
      button.classList.remove("added");
      if (button.classList.contains("product-action")) {
        button.setAttribute(
          "aria-label",
          `${storeTranslations[currentLanguage].addToCart}: ${product.title}`
        );
        button.replaceChildren(createIcon("cart"));
      } else {
        button.textContent = storeTranslations[currentLanguage].addToCart;
      }
    }, 1400);
  }

  cartCount.classList.remove("bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("bump");
}

function animateProductToCart(product, button) {
  const cartButton = document.getElementById("cart-floating-button");
  if (!cartButton) return;

  let sourceImage = null;
  if (button) {
    const card = button.closest(".store-product-card");
    if (card) sourceImage = card.querySelector(".product-image-wrap img");
  }
  if (!sourceImage) {
    sourceImage = productDialog.querySelector(".product-detail-image img");
  }

  if (sourceImage) {
    const sourceRect = sourceImage.getBoundingClientRect();
    const cartRect = cartButton.getBoundingClientRect();
    const flightSize = 58;
    const flightImage = document.createElement("img");
    flightImage.className = "cart-flight-image";
    flightImage.src = product.image;
    flightImage.alt = "";
    flightImage.style.width = `${flightSize}px`;
    flightImage.style.height = `${flightSize}px`;
    flightImage.style.left = `${sourceRect.left + (sourceRect.width - flightSize) / 2}px`;
    flightImage.style.top = `${sourceRect.top + (sourceRect.height - flightSize) / 2}px`;
    document.body.append(flightImage);

    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const endX = cartRect.left + cartRect.width / 2;
    const endY = cartRect.top + cartRect.height / 2;
    const deltaX = endX - startX;
    const deltaY = endY - startY;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !flightImage.animate) {
      flightImage.remove();
      return;
    }

    const animation = flightImage.animate([
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${deltaX * 0.55}px, ${deltaY * 0.25 - 70}px) scale(0.72)`, opacity: 0.95, offset: 0.55 },
      { transform: `translate(${deltaX}px, ${deltaY}px) scale(0.12)`, opacity: 0.2 }
    ], {
      duration: 1500,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    });
    animation.finished.finally(() => flightImage.remove());
  }

  cartButton.classList.remove("cart-pop");
  void cartButton.offsetWidth;
  cartButton.classList.add("cart-pop");
  window.setTimeout(() => cartButton.classList.remove("cart-pop"), 500);
}

function updateCartUI() {
  cartCount.textContent = String(cart.reduce((total, item) => total + item.quantity, 0));
  renderCart();
}

function renderCart() {
  cartItemsContainer.replaceChildren();
  if (cart.length === 0) {
    const empty = createElement("div", "cart-empty");
    empty.append(createElement("h3", "", storeTranslations[currentLanguage].cartEmpty));
    empty.append(createElement("p", "", storeTranslations[currentLanguage].cartEmptyDescription));
    cartItemsContainer.append(empty);
    cartTotal.textContent = "$0.00";
    return;
  }

  let subtotal = 0;
  cart.forEach((cartItem) => {
    const product = products.find((item) => item.id === cartItem.id);
    if (!product) return;
    const itemSubtotal = product.price * cartItem.quantity;
    subtotal += itemSubtotal;

    const item = createElement("article", "cart-item");
    const imageWrap = createElement("div", "cart-item-image");
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;
    image.loading = "lazy";
    imageWrap.append(image);

    const info = createElement("div", "cart-item-info");
    info.append(createElement("h3", "cart-item-title", product.title));
    info.append(createElement("span", "cart-unit-price", `${formatPrice(product.price)} ${storeTranslations[currentLanguage].each}`));

    const actions = createElement("div", "cart-item-actions");
    const quantity = createElement("div", "quantity-control");
    const decrease = createElement("button", "", "−");
    decrease.type = "button";
    decrease.setAttribute("aria-label", `${storeTranslations[currentLanguage].decreaseQuantity}: ${product.title}`);
    decrease.addEventListener("click", () => changeQuantity(product.id, -1, decrease));
    const quantityText = createElement("span", "", String(cartItem.quantity));
    const increase = createElement("button", "", "+");
    increase.type = "button";
    increase.setAttribute("aria-label", `${storeTranslations[currentLanguage].increaseQuantity}: ${product.title}`);
    increase.addEventListener("click", () => changeQuantity(product.id, 1));
    quantity.append(decrease, quantityText, increase);

    actions.append(quantity);
    actions.append(createElement("strong", "cart-item-subtotal", formatPrice(itemSubtotal)));
    const remove = createElement("button", "remove-cart-item", storeTranslations[currentLanguage].remove);
    remove.type = "button";
    remove.addEventListener("click", () => openRemoveConfirmation(product.id, remove));
    actions.append(remove);

    item.append(imageWrap, info, actions);
    cartItemsContainer.append(item);
  });
  cartTotal.textContent = formatPrice(subtotal);
}

function changeQuantity(productId, change, opener) {
  const item = cart.find((cartItem) => cartItem.id === productId);
  if (!item) return;
  if (change < 0 && item.quantity === 1) {
    openRemoveConfirmation(productId, opener);
    return;
  }
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== productId);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
}

function openRemoveConfirmation(productId, opener) {
  pendingRemoveProductId = productId;
  removeConfirmOpener = opener || document.activeElement;
  removeConfirmDialog.showModal();
  document.body.classList.add("dialog-open");
  cancelRemoveButton.focus();
}

confirmRemoveButton.addEventListener("click", () => {
  if (pendingRemoveProductId !== null) removeFromCart(pendingRemoveProductId);
  pendingRemoveProductId = null;
  closeDialog(removeConfirmDialog);
});

cancelRemoveButton.addEventListener("click", () => closeDialog(removeConfirmDialog));

document.getElementById("cart-floating-button").addEventListener("click", (event) => {
  renderCart();
  openDialog(cartDialog, event.currentTarget);
});

document.querySelectorAll("[data-dialog-close]").forEach((button) => {
  button.addEventListener("click", () => closeDialog(document.getElementById(button.dataset.dialogClose)));
});

[productDialog, cartDialog, removeConfirmDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener("close", () => {
    if (!productDialog.open && !cartDialog.open && !removeConfirmDialog.open) {
      document.body.classList.remove("dialog-open");
    }
    if (dialog === removeConfirmDialog) {
      if (removeConfirmOpener && typeof removeConfirmOpener.focus === "function") {
        removeConfirmOpener.focus();
      }
    } else if (dialogOpener && typeof dialogOpener.focus === "function") {
      dialogOpener.focus();
    }
  });
});

renderCategorySkeleton();
updateCartUI();
applyStoreLanguage(currentLanguage);
loadStoreData();
updateFloatingCartPosition();