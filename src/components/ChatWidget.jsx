// Виджет «Чат с консультантом» (КР №5): плавающая кнопка, окно,
// простые автоответы по ключевым словам. Внешний сервис не нужен.

import { useEffect, useRef, useState } from 'react';

const ANSWERS = [
  { re: /размер|размерн|xs|\bs\b|\bm\b|\bl\b/i, text: 'Размерная сетка XS–L с посадкой по фигуре. Между двумя размерами: меньший — плотно, больший — оверсайз 🙂' },
  { re: /доставк|курьер|пункт|срок/i, text: 'Отправляем в день заказа (до 16:00), доставка по России 1–3 дня. По Москве можно забрать из шоурума в день заказа.' },
  { re: /возврат|обмен/i, text: 'Возврат 14 дней без объяснений + примерка при получении: не подошло — сразу отказ от заказа.' },
  { re: /оплат|карт|сбп|рассрочк/i, text: 'Оплата картой онлайн, СБП или наличными при получении. Промокод DECOTA10 — минус 10% на первый заказ 🎁' },
  { re: /скидк|промо|акци/i, text: 'Сейчас действует промокод DECOTA10 (−10%). Постоянным покупателям приходят персональные промокоды на e-mail.' },
  { re: /шоурум|адрес|где вы|магазин/i, text: 'Шоурум: Москва, Нижний Кисельный пер., 5, вход со двора, 2 этаж. Пн–Пт 10–21, Сб 10–20, Вс 11–19.' },
  { re: /состав|ткань|материал|альпак/i, text: 'В составе шерсть альпаки и вискоза — мягко и тепло. Точный состав указан на странице каждого товара.' },
  { re: /привет|здравств|хай|добр/i, text: 'Привет! Я консультант DECOTA 👋 Спрашивайте про размеры, доставку, оплату и возврат.' },
  { re: /спасибо|благодар/i, text: 'Всегда пожалуйста! Если что — я здесь 💜' }
];

const HINTS = ['Размеры', 'Доставка', 'Оплата', 'Возврат', 'Промокод'];

function answer(question) {
  const found = ANSWERS.find((item) => item.re.test(question));
  return found
    ? found.text
    : 'Уточните, пожалуйста: размеры, доставка, оплата или возврат? Могу позвать живого менеджера — оставьте заявку на странице «О нас».';
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const inputRef = useRef(null);
  const logRef = useRef(null);

  // Приветствие при первом открытии
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ who: 'bot', text: 'Привет! Я консультант DECOTA 👋 Чем помочь?' }]);
    }
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    logRef.current?.scrollTo({ top: 1e9 });
  }, [messages]);

  function send(text) {
    const question = text.trim();
    if (!question) {
      return;
    }
    setMessages((prev) => [...prev, { who: 'me', text: question }]);
    setDraft('');
    setTimeout(() => {
      setMessages((prev) => [...prev, { who: 'bot', text: answer(question) }]);
    }, 500);
  }

  return (
    <>
      <button
        type="button"
        className="chat-toggle"
        aria-label={open ? 'Закрыть чат с консультантом' : 'Открыть чат с консультантом'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? '×' : '💬'}
      </button>

      <div className="chat-window" role="dialog" aria-label="Чат с консультантом" hidden={!open}>
        <div className="chat__head">
          <span>Консультант DECOTA</span>
          <button type="button" className="chat__close" aria-label="Закрыть чат" onClick={() => setOpen(false)}>×</button>
        </div>

        <div className="chat__log" ref={logRef}>
          {messages.map((message, index) => (
            <div className={'chat__msg chat__msg--' + message.who} key={index}>{message.text}</div>
          ))}
        </div>

        <div className="chat__hints">
          {HINTS.map((hint) => (
            <button type="button" className="chat__hint" key={hint} onClick={() => send(hint)}>{hint}</button>
          ))}
        </div>

        <form
          className="chat__form"
          onSubmit={(event) => {
            event.preventDefault();
            send(draft);
          }}
        >
          <input
            className="chat__input"
            placeholder="Напишите вопрос…"
            aria-label="Сообщение консультанту"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            ref={inputRef}
          />
          <button className="button" type="submit">→</button>
        </form>
      </div>
    </>
  );
}
