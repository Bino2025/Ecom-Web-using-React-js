import ProductList from '../components/ProductList.jsx'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

const Women = () => {
  const { addToCart } = useCart()
  const womenProducts = products.filter(
    (product) => product.category === 'women',
  )

  return (
    <div>
      <header className="page-header">
        <h1>Women</h1>
        <p className="muted">
          Elevated silhouettes, comfort-first fabrics, and statement details.
        </p>
      </header>

      <ProductList
        title="Fresh for Her"
        items={womenProducts}
        onAddToCart={addToCart}
        emptyText="Check back soon for new arrivals."
      />
    </div>
  )
}

export default Women

