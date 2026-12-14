// Панель каталога: поиск, категория, сортировка, «только избранное».

import { CATEGORIES } from '../api/productsApi';

export default function CatalogControls({ controls, onChange }) {
  return (
    <form className="catalog-controls" onSubmit={(event) => event.preventDefault()}>
      <label className="field">
        <span className="field__label">Поиск</span>
        <input
          type="search"
          name="query"
          value={controls.query}
          placeholder="Например: кардиган или бордо"
          onChange={(event) => onChange({ query: event.target.value })}
        />
      </label>

      <label className="field">
        <span className="field__label">Категория</span>
        <select
          name="category"
          value={controls.category}
          onChange={(event) => onChange({ category: event.target.value })}
        >
          <option value="all">Все категории</option>
          {CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>{item.title}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span className="field__label">Сортировка</span>
        <select
          name="sort"
          value={controls.sort}
          onChange={(event) => onChange({ sort: event.target.value })}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title">По названию (А–Я)</option>
        </select>
      </label>

      <label className="field field--checkbox">
        <span className="field__label">Избранное</span>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={controls.favoritesOnly}
            onChange={(event) => onChange({ favoritesOnly: event.target.checked })}
          />
          <span>только ★ избранное</span>
        </label>
      </label>
    </form>
  );
}
