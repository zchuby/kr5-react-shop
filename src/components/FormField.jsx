// Поле формы с подписью и выводом ошибки (controlled input).

export default function FormField({ label, error, hint, children }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
      {hint && !error ? <small className="field__hint">{hint}</small> : null}
      {error ? <small className="field__error" role="alert">{error}</small> : null}
    </label>
  );
}
