import { Link } from 'react-router-dom'
import { BookCover } from '../components/BookCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, getDiscountedPrice } from '../data/catalog.js'
import { bookSlug } from '../data/catalog.js'

export const DELIVERY_CHARGE = 250

export function getCartSubtotal(items) {
  return items.reduce((sum, item) => sum + getDiscountedPrice(item.book) * item.quantity, 0)
}

export function OrderSummary({ items }) {
  const subtotal = getCartSubtotal(items)
  const delivery = items.length ? DELIVERY_CHARGE : 0

  return (
    <aside className="order-summary">
      <h2>Order Summary</h2>
      <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
      <div><span>Delivery</span><strong>{delivery ? formatPrice(delivery) : 'Free'}</strong></div>
      <div className="order-total"><span>Total</span><strong>{formatPrice(subtotal + delivery)}</strong></div>
    </aside>
  )
}

export default function CartPage() {
  const { items, increaseQty, decreaseQty, removeFromCart } = useCart()

  return (
    <main className="shop-page">
      <section className="catalog">
        <div className="wrap content">
          <div className="section-title"><div><h1 className="page-title">Your Cart</h1></div></div>
          {!items.length ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <Link className="button primary" to="/books">Browse books</Link>
            </div>
          ) : (
            <div className="cart-page-layout">
              <div className="cart-page-items">
                {items.map(({ book, quantity }) => (
                  <article className="cart-page-item" key={bookSlug(book)}>
                    <Link className="cart-page-cover" to={`/books/${bookSlug(book)}`}><BookCover book={book} /></Link>
                    <div className="cart-page-item-info">
                      <Link to={`/books/${bookSlug(book)}`}><h2>{book.title}</h2></Link>
                      <p>{book.author}</p>
                      <strong>{formatPrice(getDiscountedPrice(book))}</strong>
                      <div className="quantity-control">
                        <button type="button" onClick={() => decreaseQty(book)} aria-label={`Decrease ${book.title} quantity`}>−</button>
                        <span>{quantity}</span>
                        <button type="button" onClick={() => increaseQty(book)} aria-label={`Increase ${book.title} quantity`}>+</button>
                      </div>
                      <button className="remove-cart-item" type="button" onClick={() => removeFromCart(book)}>Remove from Cart</button>
                    </div>
                    <strong className="cart-line-total">{formatPrice(getDiscountedPrice(book) * quantity)}</strong>
                  </article>
                ))}
              </div>
              <div>
                <OrderSummary items={items} />
                <Link className="button primary checkout-link" to="/checkout">Proceed to Checkout</Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
