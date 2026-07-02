const product = {
  name: "Nike Air",
  code: "NK-2026",
  price: 125,
  discount: 30,
  maxStock: 5,
  images: [
    "assets/product-1.png",
    "assets/product-2.png",
    "assets/product-3.png",
    "assets/product-4.png",
    "assets/product-5.png"
  ]
};

let activeIndex = 0;
let selectedQuantity = 1;
let cartQuantity = 0;

const topBar = document.getElementById("topBar");
const navLinks = document.querySelector(".nav-links");
const mobileMenu = document.getElementById("mobileMenu");
const buttonRow = document.getElementById("buttonRow");
const storePage = document.querySelector(".store-page");

const productTitle = document.getElementById("productTitle");
const productCode = document.getElementById("productCode");

const activeImage = document.getElementById("activeImage");
const imageStage = document.getElementById("imageStage");
const cartImage = document.getElementById("cartImage");

const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");
const galleryDots = document.getElementById("galleryDots");
const thumbList = document.getElementById("thumbList");

const salePrice = document.getElementById("salePrice");
const regularPrice = document.getElementById("regularPrice");

const quantityInput = document.getElementById("quantityInput");
const plusQty = document.getElementById("plusQty");
const minusQty = document.getElementById("minusQty");
const stockError = document.getElementById("stockError");

const sizeDropdown = document.getElementById("sizeDropdown");
const sizeButton = document.getElementById("sizeButton");
const currentSize = document.getElementById("currentSize");
const sizeMenu = document.getElementById("sizeMenu");

const addCart = document.getElementById("addCart");
const cartTrigger = document.getElementById("cartTrigger");
const cartPanel = document.getElementById("cartPanel");
const cartBadge = document.getElementById("cartBadge");
const cartQty = document.getElementById("cartQty");
const cartPrice = document.getElementById("cartPrice");
const clearCart = document.getElementById("clearCart");
const cartName = document.getElementById("cartName");

const discountedUnitPrice = product.price - (product.price * product.discount / 100);

function formatPrice(value) {
  return `${Number(value.toFixed(2))}€`;
}

function startApp() {
  productTitle.textContent = product.name;
  productCode.textContent = product.code;
  cartName.textContent = product.name;

  createDots();
  createThumbnails();
  showImage(0);
  updatePrice();
  updateCart();
  updateButtonPosition();
}

function showImage(index) {
  activeIndex = index;

  const selectedImage = product.images[activeIndex];
  activeImage.src = selectedImage;
  cartImage.src = selectedImage;

  resetImageHover();
  activeImage.classList.remove("image-enter");
  activeImage.offsetHeight;
  activeImage.classList.add("image-enter");

  document.querySelectorAll(".gallery-dots button").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeIndex);
  });

  document.querySelectorAll(".thumb-list button").forEach((thumb, thumbIndex) => {
    thumb.classList.toggle("active", thumbIndex === activeIndex);
  });
}

function createDots() {
  galleryDots.innerHTML = "";

  product.images.forEach((image, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show product image ${index + 1}`);
    dot.addEventListener("click", () => showImage(index));
    galleryDots.appendChild(dot);
  });
}

function createThumbnails() {
  thumbList.innerHTML = "";

  product.images.forEach((image, index) => {
    const thumbButton = document.createElement("button");
    const thumbImage = document.createElement("img");

    thumbButton.type = "button";
    thumbButton.setAttribute("aria-label", `Select image ${index + 1}`);
    thumbImage.src = image;
    thumbImage.alt = product.name;

    thumbButton.appendChild(thumbImage);
    thumbButton.addEventListener("click", () => showImage(index));
    thumbList.appendChild(thumbButton);
  });
}

function goNextImage() {
  const nextIndex = activeIndex + 1 >= product.images.length ? 0 : activeIndex + 1;
  showImage(nextIndex);
}

function goPrevImage() {
  const prevIndex = activeIndex - 1 < 0 ? product.images.length - 1 : activeIndex - 1;
  showImage(prevIndex);
}

function moveImageWithMouse(event) {
  if (window.innerWidth <= 799) return;

  const stage = imageStage.getBoundingClientRect();
  const x = (event.clientX - stage.left) / stage.width - 0.5;
  const y = (event.clientY - stage.top) / stage.height - 0.5;

  const moveX = x * 42;
  const moveY = y * 26;
  const rotateY = x * 10;
  const rotateX = -y * 10;

  activeImage.style.transform = `translate(${moveX}px, ${moveY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.045)`;
}

function resetImageHover() {
  activeImage.style.transform = "translate(0, 0) rotateX(0) rotateY(0) scale(1)";
}

function updatePrice(animate = false) {
  salePrice.textContent = formatPrice(discountedUnitPrice * selectedQuantity);
  regularPrice.textContent = formatPrice(product.price * selectedQuantity);

  if (animate) {
    salePrice.classList.remove("price-pop");
    salePrice.offsetHeight;
    salePrice.classList.add("price-pop");
  }
}

function increaseQuantity() {
  if (selectedQuantity < product.maxStock) {
    selectedQuantity += 1;
    quantityInput.value = selectedQuantity;
    stockError.classList.remove("show");
    updatePrice(true);
    return;
  }

  stockError.classList.add("show");
}

function decreaseQuantity() {
  if (selectedQuantity > 1) {
    selectedQuantity -= 1;
    quantityInput.value = selectedQuantity;
    stockError.classList.remove("show");
    updatePrice(true);
  }
}

function addToCart() {
  const updatedCartQuantity = cartQuantity + selectedQuantity;

  if (updatedCartQuantity > product.maxStock) {
    stockError.classList.add("show");
    return;
  }

  cartQuantity = updatedCartQuantity;
  stockError.classList.remove("show");
  updateCart();

  cartBadge.classList.remove("visible");
  cartBadge.offsetHeight;
  cartBadge.classList.add("visible");
}

function updateCart() {
  cartBadge.textContent = cartQuantity;
  cartQty.textContent = cartQuantity > 0 ? `x${cartQuantity}` : "0";
  cartPrice.textContent = cartQuantity > 0 ? formatPrice(discountedUnitPrice * cartQuantity) : "";

  if (cartQuantity > 0) {
    cartBadge.classList.add("visible");
  } else {
    cartBadge.classList.remove("visible");
    cartPanel.classList.remove("open");
    cartTrigger.setAttribute("aria-expanded", "false");
  }
}

function emptyCart() {
  cartQuantity = 0;
  updateCart();
}

function toggleCart() {
  if (cartQuantity === 0) return;

  cartPanel.classList.toggle("open");
  cartTrigger.setAttribute("aria-expanded", cartPanel.classList.contains("open"));
}

function toggleSizeMenu() {
  sizeDropdown.classList.toggle("open");
  sizeButton.setAttribute("aria-expanded", sizeDropdown.classList.contains("open"));
}

function toggleMobileMenu() {
  navLinks.classList.toggle("open");
  mobileMenu.setAttribute("aria-expanded", navLinks.classList.contains("open"));
}

function chooseSize(event) {
  if (event.target.tagName !== "LI") return;

  currentSize.textContent = event.target.textContent;
  sizeDropdown.classList.remove("open");
  sizeButton.setAttribute("aria-expanded", "false");
}

function closeOpenedMenus(event) {
  if (!sizeDropdown.contains(event.target)) {
    sizeDropdown.classList.remove("open");
    sizeButton.setAttribute("aria-expanded", "false");
  }

  if (!document.querySelector(".cart-area").contains(event.target)) {
    cartPanel.classList.remove("open");
    cartTrigger.setAttribute("aria-expanded", "false");
  }

  if (!navLinks.contains(event.target) && !mobileMenu.contains(event.target)) {
    navLinks.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
  }
}

function handleFixedHeader() {
  topBar.classList.toggle("fixed", window.scrollY >= 60);
}

function updateButtonPosition() {
  if (window.innerWidth > 799) return;

  const shouldStick = window.innerHeight <= storePage.offsetHeight;
  buttonRow.classList.toggle("fixed-action", shouldStick);
}

nextImage.addEventListener("click", goNextImage);
prevImage.addEventListener("click", goPrevImage);
imageStage.addEventListener("mousemove", moveImageWithMouse);
imageStage.addEventListener("mouseleave", resetImageHover);

plusQty.addEventListener("click", increaseQuantity);
minusQty.addEventListener("click", decreaseQuantity);

addCart.addEventListener("click", addToCart);
cartTrigger.addEventListener("click", toggleCart);
clearCart.addEventListener("click", emptyCart);
mobileMenu.addEventListener("click", toggleMobileMenu);

sizeButton.addEventListener("click", toggleSizeMenu);
sizeMenu.addEventListener("click", chooseSize);

document.addEventListener("click", closeOpenedMenus);
window.addEventListener("scroll", handleFixedHeader);
window.addEventListener("resize", updateButtonPosition);

startApp();
