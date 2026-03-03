import './FilterBar.css';

function FilterBar({ searchValue, maxPrice, onSearchChange, onMaxPriceChange }) {
  const handlePriceChange = (event) => {
    onMaxPriceChange(event.target.value);
  };

  return (
    <section className="filter-bar">
      <label className="filter-bar__field">
        <span className="filter-bar__label">Search by title</span>
        <input
          className="filter-bar__input"
          type="text"
          value={searchValue}
          placeholder="Example: iPhone"
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label className="filter-bar__field">
        <span className="filter-bar__label">Maximum price</span>
        <input
          className="filter-bar__input"
          type="number"
          min="0"
          value={maxPrice}
          placeholder="Example: 100"
          onChange={handlePriceChange}
        />
      </label>
    </section>
  );
}

export default FilterBar;
