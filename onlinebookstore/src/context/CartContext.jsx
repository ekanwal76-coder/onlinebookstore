import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'urdu-bazar-cart'

export function getCartItemKey(book) {
  return `${book.title}::${book.author}`
}

function readSavedCart() {
  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!savedCart) return []
    const parsedCart = JSON.parse(savedCart)
    if (!Array.isArray(parsedCart)) throw new TypeError('Saved cart must be an array')
    return parsedCart.filter(item =>
      item?.book?.title &&
      item?.book?.author &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    )
  } catch (error) {
    console.error('Could not read the saved cart from local storage.', error)
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readSavedCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error('Could not save the cart to local storage.', error)
    }
  }, [items])

  function addToCart(book) {
    setItems(current => {
      const key = getCartItemKey(book)
      const existing = current.find(item => getCartItemKey(item.book) === key)
      return existing
        ? current.map(item => getCartItemKey(item.book) === key
          ? { ...item, quantity: item.quantity + 1 }
          : item)
        : [...current, { book, quantity: 1 }]
    })
  }

  function removeFromCart(book) {
    const key = typeof book === 'string' ? book : getCartItemKey(book)
    setItems(current => current.filter(item => getCartItemKey(item.book) !== key))
  }

  function increaseQty(book) {
    const key = typeof book === 'string' ? book : getCartItemKey(book)
    setItems(current => current.map(item => getCartItemKey(item.book) === key
      ? { ...item, quantity: item.quantity + 1 }
      : item))
  }

  function decreaseQty(book) {
    const key = typeof book === 'string' ? book : getCartItemKey(book)
    setItems(current => current.map(item => getCartItemKey(item.book) === key
      ? { ...item, quantity: Math.max(1, item.quantity - 1) }
      : item))
  }

  function clearCart() {
    setItems([])
  }

  const cartCount = items.reduce((count, item) => count + item.quantity, 0)
  const value = useMemo(() => ({
    items,
    cartCount,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
  }), [items, cartCount])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
