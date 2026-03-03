import './FilterBar.css'

function FilterBar({ searchValue, maxPrice, onSearchChange, onMaxPriceChange }) {
  return (
    <section className="filter-bar">
      <label className="filter-bar__field">
        <span className="filter-bar__label">Поиск по названию</span>
        <input
          className="filter-bar__input"
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>

      <label className="filter-bar__field">
        <span className="filter-bar__label">Максимальная цена</span>
        <input
          className="filter-bar__input"
          type="number"
          min="0"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
        />
      </label>
    </section>
  )
}

export default FilterBar
