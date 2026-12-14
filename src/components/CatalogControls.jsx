// Панель управления каталогом: поиск, фильтр по категории, сортировка.

import { CATEGORIES, TIME_SLOTS } from '../api/productsApi';

export default function CatalogControls({ query, category, sort, date, time, onChange }) {
  return (
    <form className="catalog-controls" onSubmit={(event) => event.preventDefault()}>
      <label className="field">
        <span className="field__label">Поиск по названию</span>
        <input
          type="search"
          name="query"
          value={query}
          placeholder="Например: циклорама"
          onChange={(event) => onChange({ query: event.target.value })}
        />
      </label>

      <label className="field">
        <span className="field__label">Локация</span>
        <select
          name="category"
          value={category}
          onChange={(event) => onChange({ category: event.target.value })}
        >
          <option value="all">Все локации</option>
          {CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>{item.title}</option>
          ))}
        </select>
      </label>

      <div className="field field--availability">
        <span className="field__label">Свободен на дату и время</span>
        <div className="field__row">
          <input
            type="date"
            name="date"
            value={date}
            min={new Date().toISOString().slice(0, 10)}
            onChange={(event) => onChange({ date: event.target.value })}
          />
          <select
            name="time"
            value={time}
            onChange={(event) => onChange({ time: event.target.value })}
          >
            <option value="">время</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
          {date || time ? (
            <button
              type="button"
              className="field__reset"
              aria-label="Сбросить дату и время"
              onClick={() => onChange({ date: '', time: '' })}
            >
              ×
            </button>
          ) : null}
        </div>
        {date && !time ? <small className="field__hint">Выберите ещё и время</small> : null}
      </div>

      <label className="field">
        <span className="field__label">Сортировка</span>
        <select
          name="sort"
          value={sort}
          onChange={(event) => onChange({ sort: event.target.value })}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title">По названию (А–Я)</option>
        </select>
      </label>
    </form>
  );
}
