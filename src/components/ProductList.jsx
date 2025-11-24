import ProductCard from './ProductCard.jsx'

const ProductList = ({ title, items = [], onAddToCart, emptyText }) => {
  return (
    <section className="product-section">
      {title && <h2 className="section-title">{title}</h2>}

      {items.length === 0 ? (
        <p className="muted">{emptyText || 'No products found.'}</p>
      ) : (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductList

