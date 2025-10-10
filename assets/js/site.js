import { getProducts } from './modules/api.js';
import { saveCart, loadCart, clearCart } from './modules/cart.js';
import { renderProducts, renderCart, renderThankYou } from './modules/view.js';

let cart = loadCart();
let products = [];

function renderBag(cart) {
  const bag = document.querySelector('.cart-items');
  if (!bag) return;
  bag.innerHTML = cart
    .map(
      (item) => `
      <div class="bag-item">
        <img src="${item.thumbnail}" alt="${item.title}" style="width:40px;height:40px;object-fit:contain;">
      </div>
    `
    )
    .join('');
}

async function init() {
  products = await getProducts();
  renderProducts(products, addToCart);
  renderBag(cart);
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.push(product);
  saveCart(cart);
  renderBag(cart);
  alert(`${product.title} er tilføjet til kurven 🛒`);
}

function openCart() {
  renderCart(cart, handleBuy);
}

function handleBuy() {
  clearCart();
  cart = [];
  renderThankYou();
  renderBag(cart); // Tøm "Bag" efter køb
}

document.getElementById('cartBtn').addEventListener('click', openCart);

init();
