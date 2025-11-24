import { Link, Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import Men from './pages/Men.jsx'
import Women from './pages/Women.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Cart from './pages/Cart.jsx'
import Contact from './pages/Contact.jsx'

const Layout = () => (
  <>
    <Navbar />
    <main className="page-content">
      <Outlet />
    </main>
    <footer className="site-footer">
      <div className="footer-content">
        <div>
          <p className="eyebrow">Quick Links</p>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/men">Men</Link>
            </li>
            <li>
              <Link to="/women">Women</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Support</p>
          <ul>
            <li>
              <a href="#">Shipping & Returns</a>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <a href="#">FAQ</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow" style={{marginLeft:'100px'}}>Payments</p>
          <div className="payment-icons">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>PayPal</span>
            <span>Amex</span>
          </div>
        </div>
      </div>
      <p>© {new Date().getFullYear()} SHOPIFY. All rights reserved.</p>
    </footer>
  </>
)

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="men" element={<Men />} />
        <Route path="women" element={<Women />} />
        <Route path="about" element={<About />} />
        <Route path="blog" element={<Blog />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="contact" element={<Contact />} />
      </Route>
      <Route
        path="*"
        element={
          <main className="text-page">
            <h1>Page not found</h1>
            <p>Try heading back to the homepage to continue shopping.</p>
          </main>
        }
      />
      </Routes>
    </>
  )
}

export default App
