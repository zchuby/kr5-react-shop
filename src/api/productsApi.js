// API-слой проекта (КР №5).
// Сейчас данные читаются из public/products.json через fetch —
// при подключении backend достаточно заменить BASE_URL, не трогая компоненты.

// BASE_URL учитывает base-путь сборки (локально '/', на GitHub Pages — '/kr5-react-shop/'),
// поэтому fetch работает и в dev, и на деплое без изменений.
const BASE_URL = import.meta.env.BASE_URL + 'products.json';
const BOOKINGS_URL = import.meta.env.BASE_URL + 'bookings.json';
const DELAY_MS = 400;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('Не удалось загрузить список залов (HTTP ' + response.status + ')');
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
  const products = await getProducts();
  const id = Number(productId);
  return products.find((product) => product.id === id) || null;
}

export const TIME_SLOTS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

export const CATEGORIES = [
  { id: 'baumanskaya', title: 'Бауманская' },
  { id: 'dmitrovskaya', title: 'Дмитровская' },
  { id: 'preobrazhenskaya', title: 'Преображенская площадь' }
];

// Расписание занятости залов (mock backend для фильтра «свободен на дату и время»).
export async function getBookings() {
  const response = await fetch(BOOKINGS_URL);
  if (!response.ok) {
    throw new Error('Не удалось загрузить расписание занятости');
  }
  return response.json();
}
