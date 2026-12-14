// Панель управления каталогом: поиск, фильтр по категории, сортировка.

import { CATEGORIES } from '../api/productsApi';

export default function CatalogControls({ query, category, sort, onChange }) {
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
