import ProductList from '../components/ProductList.jsx'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

const Men = () => {
  const { addToCart } = useCart()
  const menProducts = products.filter((product) => product.category === 'men')

  return (
    <div>
      <header className="page-header">
        <h1>Men</h1>
        <p className="muted">
          Tailored basics, versatile layers, and performance-ready footwear.
        </p>
      </header>

      <ProductList
        title="Essentials for Him"
        items={menProducts}
        onAddToCart={addToCart}
        emptyText="Fresh drops coming soon."
      />
    </div>
  )
}

export default Men

