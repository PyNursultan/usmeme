import { useContext, useMemo, useState } from 'react'
import FilterBar from '../../components/FilterBar/FilterBar'
import ProductCard from '../../components/ProductCard/ProductCard'
import { ProductContext } from '../../context/ProductContext'
import './CatalogPage.css'

function CatalogPage() {
  const { products, loading, error, fetchProducts } = useContext(ProductContext)
  const [search, setSearch] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchByName = product.title.toLowerCase().includes(search.toLowerCase())
      const matchByPrice = maxPrice === '' || product.price <= Number(maxPrice)
      return matchByName && matchByPrice
    })
  }, [products, search, maxPrice])

  return (
    <section className="catalog">
      <h1 className="catalog__title">Каталог товаров</h1>

      <FilterBar
        searchValue={search}
        maxPrice={maxPrice}
        onSearchChange={setSearch}
        onMaxPriceChange={setMaxPrice}
      />

      {loading && <p className="catalog__status">Загрузка...</p>}

      {!loading && error && (
        <div className="catalog__status-box">
          <p className="catalog__status catalog__status--error">{error}</p>
          <button className="catalog__button" type="button" onClick={fetchProducts}>
            Повторить
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="catalog__count">Найдено: {filteredProducts.length}</p>
          <div className="catalog__grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default CatalogPage
