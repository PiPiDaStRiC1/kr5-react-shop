const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары (HTTP ${response.status}).`);
  }

  return response.json();
}

function isValidProduct(product) {
  return (
    product &&
    typeof product.id === 'string' &&
    typeof product.title === 'string' &&
    typeof product.category === 'string' &&
    Number.isFinite(product.price) &&
    typeof product.description === 'string'
  );
}

export async function getProducts(options = {}) {
  const data = await requestJson(PRODUCTS_URL, options);
  if (!Array.isArray(data) || !data.every(isValidProduct)) {
    throw new Error('Файл каталога содержит некорректные данные товаров.');
  }
  return data;
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  return products.find((product) => product.id === productId) ?? null;
}
