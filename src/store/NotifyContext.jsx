// Контекст уведомлений (КР №5): всплывающие тосты внизу справа.
// notify.success(title, text) / error / info — тост живёт 3 секунды.

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

const AUTO_HIDE_MS = 3000;
const NotifyContext = createContext(null);

export function NotifyProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
    clearTimeout(timers.current[id]);
    delete timers.current[id];
  }, []);

  const show = useCallback((type, title, text) => {
    const id = ++counter.current;
    setToasts((prev) => [...prev.slice(-3), { id, type, title, text }]);
    timers.current[id] = setTimeout(() => dismiss(id), AUTO_HIDE_MS);
  }, [dismiss]);

  const value = useMemo(() => ({
    success: (title, text) => show('success', title, text),
    error: (title, text) => show('error', title, text),
    info: (title, text) => show('info', title, text)
  }), [show]);

  return (
    <NotifyContext.Provider value={value}>
      {children}
      <div className="notify-stack" aria-live="polite">
        {toasts.map((toast) => (
          <div className={'notify notify--' + toast.type} key={toast.id} role="status">
            <div>
              <strong>{toast.title}</strong>
              {toast.text ? <span>{toast.text}</span> : null}
            </div>
            <button type="button" aria-label="Закрыть уведомление" onClick={() => dismiss(toast.id)}>×</button>
          </div>
        ))}
      </div>
    </NotifyContext.Provider>
  );
}

export function useNotify() {
  const context = useContext(NotifyContext);
  if (!context) {
    throw new Error('useNotify должен использоваться внутри NotifyProvider');
  }
  return context;
}
