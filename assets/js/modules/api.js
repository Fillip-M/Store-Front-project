// Henter data fra DummyJSON API
const API_URL = 'https://dummyjson.com/products';

export async function getProducts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data.products.slice(0, 6); // viser 6 produkter
}

export async function getProductById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}
