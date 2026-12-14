// Контекст сравнения товаров (КР №5): до 4 позиций, сохраняется в localStorage.

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNotify } from './NotifyContext';

const COMPARE_KEY = 'decota-compare';
const MAX = 4;

function readStorage() {
  try {
    const raw = localStorage.getItem(COMPARE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX) : [];
  } catch {
    return [];
  }
}

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [list, setList] = useState(readStorage);
  const [dialogOpen, setDialogOpen] = useState(false);
  const notify = useNotify();

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
    } catch {
      /* игнорируем ошибки записи */
    }
  }, [list]);

  const value = useMemo(() => {
    function toggle(id) {
      setList((prev) => {
        if (prev.includes(id)) {
          notify.info('Сравнение', 'Товар убран из сравнения');
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= MAX) {
          notify.error('Сравнение', 'Максимум ' + MAX + ' товара');
          return prev;
        }
        notify.success('Сравнение', 'Добавлено, всего: ' + (prev.length + 1));
        return [...prev, id];
      });
    }

    function clear() {
      setList([]);
    }

    // Открытие таблицы из шапки; пустое сравнение не открываем — подсказка тостом.
    function openCompare() {
      if (list.length === 0) {
        notify.info('Сравнение', 'Отмечайте товары кнопкой ⇄ в каталоге');
        return;
      }
      setDialogOpen(true);
    }

    function closeCompare() {
      setDialogOpen(false);
    }

    return { list, toggle, clear, openCompare, closeCompare, dialogOpen, max: MAX };
  }, [list, notify, dialogOpen]);

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare должен использоваться внутри CompareProvider');
  }
  return context;
}
