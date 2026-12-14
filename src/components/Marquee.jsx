// Бегущая строка под шапкой (КР №5): коллекция, промокод, доставка, возврат.
// Трек продублирован — бесшовная прокрутка через translateX(-50%).

const ITEMS = [
  'Новая коллекция FW 26/27',
  'Промокод DECOTA10 — скидка 10% на первый заказ',
  'Доставка по России 1–3 дня',
  'Возврат 14 дней без вопросов'
];

export default function Marquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {track.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    </div>
  );
}
