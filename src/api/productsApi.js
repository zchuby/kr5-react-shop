// API-слой проекта (КР №5). Данные читаются из public/products.json через fetch —
// при подключении backend достаточно заменить BASE_URL, не трогая компоненты.

const BASE_URL = import.meta.env.BASE_URL + 'products.json';
const DELAY_MS = 400;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('Не удалось загрузить каталог (HTTP ' + response.status + ')');
  }

  return response.json();
}

// Список товаров. Искусственная задержка имитирует сеть,
// чтобы состояния загрузки были видны.
export async function getProducts() {
  await delay(DELAY_MS);
  return request();
}

// Товар по id. На backend заменится на GET /products/:id.
export async function getProductById(productId) {
  const products = await request();
  const id = Number(productId);
  return products.find((product) => product.id === id) || null;
}

export const CATEGORIES = [
  { id: 'cardigans', title: 'Кардиганы' },
  { id: 'sweaters', title: 'Свитеры' },
  { id: 'tops', title: 'Топы и корсеты' },
  { id: 'dresses', title: 'Платья' },
  { id: 'skirts', title: 'Юбки' },
  { id: 'jackets', title: 'Бомберы' },
  { id: 'suits', title: 'Костюмы' }
];
