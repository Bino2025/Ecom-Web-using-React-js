import { NavLink, Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/men', label: 'Men' },
  { to: '/women', label: 'Women' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

const Navbar = () => {
  const { cartCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen((prev) => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        SHOP<span>IFY</span>
      </Link>

      <div className="nav-actions">

        <button
          className={menuOpen ? 'menu-toggle open' : 'menu-toggle'}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
            end={link.to === '/'}
            onClick={closeMenu}
          >
            {link.label}
          </NavLink>
        ))}
        <Link
          to="/cart"
          className="cart-icon-link"
          onClick={closeMenu}
          aria-label="Open cart"
        >
          <span className="cart-icon">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1.5" />
              <circle cx="19" cy="21" r="1.5" />
              <path d="M2 3h2l2.4 12.2c.1.6.6 1 1.2 1H19a1 1 0 0 0 1-.8l1.6-8.4H6.3" />
            </svg>
          </span>
          <span className="cart-badge">{cartCount}</span>
        </Link>
      </nav>

      <div
        className={menuOpen ? 'nav-overlay open' : 'nav-overlay'}
        onClick={closeMenu}
      />
    </header>
  )
}

export default Navbar

