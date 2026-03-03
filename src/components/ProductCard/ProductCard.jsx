import './ProductCard.css';

function ProductCard({ product }) {
  const imageSrc = product.thumbnail || product.images?.[0];

  return (
    <article className="product-card">
      <div className="product-card__media">
        {imageSrc ? (
          <img className="product-card__image" src={imageSrc} alt={product.title} loading="lazy" />
        ) : (
          <div className="product-card__placeholder">No image</div>
        )}
      </div>

      <div className="product-card__content">
        <h2 className="product-card__title">{product.title}</h2>
        <p className="product-card__price">${product.price}</p>
      </div>
    </article>
  );
}

export default ProductCard;
