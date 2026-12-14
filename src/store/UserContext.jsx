// Контекст личного кабинета (КР №5).
// «Вход» — имитация: имя и e-mail сохраняются в localStorage вместе с историей
// заказов. При подключении backend здесь появится настоящий auth-запрос.

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const USER_KEY = 'decota-user';
const ORDERS_KEY = 'decota-orders';
const UserContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed || fallback;
  } catch {
    return fallback;
  }
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => readJson(USER_KEY, null));
  const [orders, setOrders] = useState(() => {
    const list = readJson(ORDERS_KEY, []);
    return Array.isArray(list) ? list : [];
  });

  useEffect(() => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const value = useMemo(() => {
    function login(name, email) {
      setUser({ name, email });
    }

    function logout() {
      setUser(null);
    }

    // Заказ: номер, дата, состав (товар+кол-во+цена), сумма.
    function addOrder(items, total) {
      const order = {
        id: Date.now(),
        number: 'D-' + String(Date.now()).slice(-6),
        date: new Date().toLocaleDateString('ru-RU'),
        total,
        items
      };
      setOrders((prev) => [order, ...prev]);
      return order;
    }

    return { user, orders, login, logout, addOrder };
  }, [user, orders]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser должен использоваться внутри UserProvider');
  }
  return context;
}
