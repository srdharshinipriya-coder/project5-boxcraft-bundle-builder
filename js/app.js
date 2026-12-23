let cart = [];

const productsGrid = document.getElementById("products-grid");
const boxContents = document.getElementById("box-contents");
const emptyState = document.getElementById("empty-state");
const boxCountEl = document.getElementById("box-count");
const progressBar = document.getElementById("progress-bar");
const drawerBadge = document.getElementById("drawer-badge");
const totalPriceEl = document.getElementById("total-price");
const checkoutBtn = document.getElementById("checkout-btn");

const checkoutModal = document.getElementById("checkout-modal");
const modalClose = document.getElementById("modal-close");
const modalSummaryList = document.getElementById("modal-summary-list");
const modalItemCount = document.getElementById("modal-item-count");
const modalTotalPrice = document.getElementById("modal-total-price");
const modalEditBtn = document.getElementById("modal-edit-btn");
const modalConfirmBtn = document.getElementById("modal-confirm-btn");

function renderProducts() {
  productsGrid.innerHTML = PRODUCTS.map(function (product) {
    return (
      '<div class="product-card">' +
        '<div class="product-img-wrapper">' +
          '<img src="' + product.image + '" alt="' + product.name + '">' +
          '<span class="cat-badge">' + product.category + "</span>" +
        "</div>" +
        '<div class="product-info">' +
          "<h4>" + product.name + "</h4>" +
          '<p class="product-desc">' + product.description + "</p>" +
          '<div class="card-footer">' +
            '<span class="product-price">₹' + product.price + "</span>" +
            '<button class="add-btn" onclick="addToCart(\'' + product.id + "')\">Add to Box ＋</button>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }).join("");
}

function addToCart(id) {
  const product = PRODUCTS.find(function (p) { return p.id === id; });
  if (!product) return;

  const existingItem = cart.find(function (item) { return item.id === id; });
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
      quantity: 1
    });
  }
  updateCartUI();
}

function updateQuantity(id, change) {
  const item = cart.find(function (i) { return i.id === id; });
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(function (i) { return i.id !== id; });
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
  const totalPrice = cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);

  boxContents.querySelectorAll(".cart-item").forEach(function (el) { el.remove(); });

  if (cart.length === 0) {
    emptyState.style.display = "flex";
  } else {
    emptyState.style.display = "none";
    const itemsHTML = cart.map(function (item) {
      return (
        '<div class="cart-item" data-id="' + item.id + '">' +
          '<img src="' + item.image + '" alt="' + item.name + '" class="cart-item-img">' +
          '<div class="cart-item-details">' +
            '<div class="cart-item-name">' + item.name + "</div>" +
            '<div class="cart-item-price">₹' + item.price + "</div>" +
          "</div>" +
          '<div class="cart-controls">' +
            '<button class="qty-btn" onclick="updateQuantity(\'' + item.id + "', -1)\">−</button>" +
            '<span class="qty-count">' + item.quantity + "</span>" +
            '<button class="qty-btn" onclick="updateQuantity(\'' + item.id + "', 1)\">＋</button>" +
          "</div>" +
        "</div>"
      );
    }).join("");
    boxContents.insertAdjacentHTML("beforeend", itemsHTML);
  }

  boxCountEl.textContent = totalItems + " items";
  drawerBadge.textContent = totalItems + " Items";
  progressBar.style.width = Math.min((totalItems / 3) * 100, 100) + "%";
  totalPriceEl.textContent = "₹" + totalPrice.toLocaleString("en-IN");
  checkoutBtn.disabled = totalItems === 0;
}

function showCheckoutModal() {
  const totalItems = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
  const totalPrice = cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);

  modalSummaryList.innerHTML = cart.map(function (item) {
    return (
      '<div class="summary-item">' +
        "<span>" + item.name + " x" + item.quantity + "</span>" +
        "<span>₹" + (item.price * item.quantity).toLocaleString("en-IN") + "</span>" +
      "</div>"
    );
  }).join("");

  modalItemCount.textContent = totalItems + (totalItems > 1 ? " items" : " item");
  modalTotalPrice.textContent = "₹" + totalPrice.toLocaleString("en-IN");
  checkoutModal.classList.add("active");
}

function hideCheckoutModal() {
  checkoutModal.classList.remove("active");
}

checkoutBtn.addEventListener("click", showCheckoutModal);
modalClose.addEventListener("click", hideCheckoutModal);
modalEditBtn.addEventListener("click", hideCheckoutModal);

modalConfirmBtn.addEventListener("click", function () {
  alert("🎉 Thank you! Your custom gift box order has been placed successfully!");
  cart = [];
  updateCartUI();
  hideCheckoutModal();
});

renderProducts();
updateCartUI();