// Валидация формы заявки (КР №5).
// Возвращает объект с текстами ошибок; пустой объект = форма корректна.

const PHONE_RE = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateOrderForm(values) {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Укажите имя (минимум 2 символа).';
  }

  if (!values.email || !EMAIL_RE.test(values.email)) {
    errors.email = 'Укажите корректный e-mail, например example@mail.ru.';
  }

  if (!values.phone || !PHONE_RE.test(values.phone)) {
    errors.phone = 'Телефон в формате +7 (900) 000-00-00.';
  }

  if (!values.productId) {
    errors.productId = 'Выберите зал или пункт «Нужна консультация».';
  }

  if (!values.agreement) {
    errors.agreement = 'Без согласия заявку отправить нельзя.';
  }

  return errors;
}
