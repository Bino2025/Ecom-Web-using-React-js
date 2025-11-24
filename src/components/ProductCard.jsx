import { Link } from 'react-router-dom'

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrapper">
        <img src={product.images[0]} alt={product.title} />
      </Link>

      <div className="product-card-body">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.title}</h3>
          <p className="product-price">${product.price.toFixed(2)}</p>
        </div>

        <div className="product-card-actions">
          <Link to={`/product/${product.id}`} className="btn ghost">
            View
          </Link>
          <button
            className="btn primary"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard

