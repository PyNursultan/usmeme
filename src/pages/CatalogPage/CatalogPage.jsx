import { useContext, useMemo, useState } from 'react';
import FilterBar from '../../components/FilterBar/FilterBar';
import ProductCard from '../../components/ProductCard/ProductCard';
import { ProductContext } from '../../context/ProductContext';
import './CatalogPage.css';

function CatalogPage() {
  const { products, loading, error, fetchProducts } = useContext(ProductContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const hasPriceFilter = maxPrice !== '';
    const parsedPriceLimit = Number(maxPrice);

    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(normalizedQuery);
      const matchesPrice =
        !hasPriceFilter || (!Number.isNaN(parsedPriceLimit) && product.price <= parsedPriceLimit);

      return matchesSearch && matchesPrice;
    });
  }, [products, searchQuery, maxPrice]);

  return (
    <section className="catalog">
      <header className="catalog__header">
        <p className="catalog__eyebrow">DummyJSON API</p>
        <h1 className="catalog__title">Product Catalog</h1>
        <p className="catalog__subtitle">
          Search by title and filter by maximum price using Context API and useMemo.
        </p>
      </header>

      <FilterBar
        searchValue={searchQuery}
        maxPrice={maxPrice}
        onSearchChange={setSearchQuery}
        onMaxPriceChange={setMaxPrice}
      />

      {loading && <p className="catalog__status">Loading products...</p>}

      {!loading && error && (
        <div className="catalog__error-box">
          <p className="catalog__status catalog__status--error">{error}</p>
          <button className="catalog__retry-button" type="button" onClick={fetchProducts}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="catalog__result-count">
            Products found: <span className="catalog__result-value">{filteredProducts.length}</span>
          </p>
          {filteredProducts.length === 0 ? (
            <p className="catalog__status">No products match the current filters.</p>
          ) : (
            <div className="catalog__grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default CatalogPage;
