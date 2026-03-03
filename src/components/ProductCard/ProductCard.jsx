import './ProductCard.css'

function ProductCard({ product }) {
  const imageSrc = product.thumbnail || product.images?.[0]

  return (
    <article className="product-card">
      <img className="product-card__image" src={imageSrc} alt={product.title} />
      <div className="product-card__body">
        <h2 className="product-card__title">{product.title}</h2>
        <p className="product-card__price">${product.price}</p>
      </div>
    </article>
  )
}

export default ProductCard
