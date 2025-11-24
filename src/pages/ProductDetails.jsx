import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

const ProductDetails = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const product = products.find((item) => item.id === id)
  const [selectedImage, setSelectedImage] = useState(
    product?.images?.[0] ?? '',
  )
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? null)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    setSelectedSize(product?.sizes?.[0] ?? null)
    setSelectedImage(product?.images?.[0] ?? '')
  }, [product])

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current)
      }
    }
  }, [])

  const showToast = (message) => {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize)
    showToast('Added to cart')
  }

  if (!product) {
    return (
      <section className="text-page">
        <h1>Product not found</h1>
        <p>
          We couldn’t find the product you’re looking for. Head back to the
          <Link to="/" className="inline-link">
            homepage
          </Link>{' '}
          to browse our latest arrivals.
        </p>
      </section>
    )
  }

  return (
    <>
      <section className="product-details">
        <div className="product-gallery">
          <img src={selectedImage} alt={product.title} className="hero-image" />
          <div className="thumbnail-row">
            {product.images.map((image) => (
              <button
                key={image}
                className={
                  image === selectedImage ? 'thumbnail active' : 'thumbnail'
                }
                onClick={() => setSelectedImage(image)}
              >
                <img src={image} alt={product.title} />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p className="muted">{product.description}</p>

          {product.sizes && (
            <div className="size-row">
              <span>Sizes:</span>
              <div className="size-chip-row">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={
                      size === selectedSize ? 'size-chip active' : 'size-chip'
                    }
                    onClick={() => setSelectedSize(size)}
                    type="button"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="product-actions">
            <button
              className="btn primary"
              onClick={handleAddToCart}
              disabled={product.sizes?.length > 0 && !selectedSize}
            >
              Add to Cart
            </button>
            <Link to="/cart" className="btn secondary">
              Go to Cart
            </Link>
          </div>
        </div>
      </section>

      <div className={toast ? 'toast-notice visible' : 'toast-notice'}>
        {toast}
      </div>
    </>
  )
}

export default ProductDetails

