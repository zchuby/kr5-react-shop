// Кнопка «Наверх» (КР №5): появляется после прокрутки, плавный возврат.
// Внизу справа лесенкой: «Наверх», выше — чат консультанта.

import { useEffect, useState } from 'react';

const SHOW_AFTER_PX = 500;

export default function ToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      className="to-top"
      aria-label="Наверх"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      Наверх
    </button>
  );
}
