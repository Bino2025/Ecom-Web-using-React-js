import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'ecommerce-cart-items'

const getInitialCart = () => {
  if (typeof window === 'undefined') return []
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.warn('Unable to read cart from storage', error)
    return []
  }
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getInitialCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems))
    } catch (error) {
      console.warn('Unable to persist cart', error)
    }
  }, [cartItems])

  const normalizeSize = (size) => (size ?? null)

  const addToCart = (product, quantity = 1, size = null) => {
    const normalizedSize = normalizeSize(size ?? product.size)

    setCartItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.id === product.id &&
          normalizeSize(item.size) === normalizedSize,
      )

      if (existing) {
        return prev.map((item) =>
          item.id === product.id &&
          normalizeSize(item.size) === normalizedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [...prev, { ...product, size: normalizedSize, quantity }]
    })
  }

  const removeFromCart = (id, size = null) => {
    const normalizedSize = normalizeSize(size)
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === id && normalizeSize(item.size) === normalizedSize
          ),
      ),
    )
  }

  const updateQuantity = (id, quantity, size = null) => {
    const normalizedSize = normalizeSize(size)
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && normalizeSize(item.size) === normalizedSize
            ? { ...item, quantity: Math.max(1, quantity) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const clearCart = () => setCartItems([])

  const { cartCount, subtotal } = useMemo(() => {
    const count = cartItems.reduce((acc, item) => acc + item.quantity, 0)
    const total = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    )
    return { cartCount: count, subtotal: total }
  }, [cartItems])

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    subtotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

