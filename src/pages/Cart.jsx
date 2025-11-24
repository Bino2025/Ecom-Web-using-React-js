import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const Cart = () => {
  const { cartItems, subtotal, removeFromCart, updateQuantity } = useCart()
  const shipping = cartItems.length ? 8 : 0
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <section className="cart-page empty">
        <h1>Your cart is empty</h1>
        <p>Add something you love to make our stylists proud.</p>
        <Link to="/" className="btn primary">
          Continue shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-grid">
        <div className="cart-items">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.images[0]} alt={item.title} />
              <div className="cart-item-info">
                <div>
                  <p className="eyebrow">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p>${item.price.toFixed(2)}</p>
                  {item.size && (
                    <p className="muted small-text">Size: {item.size}</p>
                  )}
                </div>

                <div className="cart-controls">
                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1, item.size)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1, item.size)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="link-button"
                    onClick={() => removeFromCart(item.id, item.size)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="btn primary full-width">Checkout</button>
          <p className="muted small-text">
            Taxes calculated at checkout. Free returns within 30 days.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Cart

