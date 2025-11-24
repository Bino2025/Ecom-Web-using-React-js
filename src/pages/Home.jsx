import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList.jsx'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

const Home = () => {
  const { addToCart } = useCart()
  const featured = products.slice(0, 4)
  const newArrivals = products.slice(4, 8)

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">New drop</p>
          <h1>Elevate every day with effortless essentials.</h1>
          <p className="muted">
            Discover premium staples for work, weekend, and everything in
            between. Thoughtfully crafted, responsibly sourced.
          </p>
          <div className="hero-actions">
            <Link to="/men" className="btn primary">
              Shop Men
            </Link>
            <Link to="/women" className="btn secondary">
              Shop Women
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <p>Members save 15% on their first order.</p>
          <Link to="/about" className='link-button'>Learn more →</Link>
        </div>
      </section>

      <ProductList
        title="Featured Styles"
        items={featured}
        onAddToCart={addToCart}
      />

      <ProductList
        title="New Arrivals"
        items={newArrivals}
        onAddToCart={addToCart}
      />
    </>
  )
}

export default Home

