// Indeholder render-funktioner til DOM

export function renderProducts(products, addToCart) {
  const main = document.querySelector('main');
  main.innerHTML = `
    <section class="product-grid">
      ${products
        .map(
          (p) => `
        <article class="product-card">
          <img src="${p.thumbnail}" alt="${p.title}">
          <h3>${p.title}</h3>
          <p>${p.price} DKK</p>
          <button data-id="${p.id}">Køb nu</button>
        </article>`
        )
        .join('')}
    </section>
  `;

  main.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

export function renderCart(cart, buyHandler) {
  const main = document.querySelector('main');

  if (cart.length === 0) {
    main.innerHTML = `<h2>Din kurv er tom 🛒</h2>`;
    return;
  }

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  main.innerHTML = `
    <h2>🛍️ Din kurv</h2>
    ${cart.map((p) => `<p>${p.title} - ${p.price} DKK</p>`).join('')}
    <h3>Total: ${total} DKK</h3>
    <button id="buyBtn">Gennemfør køb</button>
  `;

  document.getElementById('buyBtn').addEventListener('click', buyHandler);
}

export function renderThankYou() {
  document.querySelector('main').innerHTML = `
    <h2>🎉 Tak for dit køb!</h2>
    <button id="continueBtn">Handl videre</button>
  `;
}
