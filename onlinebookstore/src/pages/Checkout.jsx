import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, getDiscountedPrice } from '../data/catalog.js'
import { DELIVERY_CHARGE, OrderSummary } from './Cart.jsx'

export default function CheckoutPage() {
  const { items, clearCart } = useCart()
  const [orderNumber, setOrderNumber] = useState('')

  function placeOrder(event) {
    event.preventDefault()
    if (!items.length) return
    setOrderNumber(`UB-${Date.now().toString().slice(-8)}`)
    clearCart()
  }

  if (orderNumber) {
    return (
      <main className="shop-page">
        <section className="catalog">
          <div className="wrap content order-success" role="status">
            <h1>Order placed successfully!</h1>
            <p>Your order number is <strong>{orderNumber}</strong>.</p>
            <p>Shukriya! We will contact you to confirm your delivery details.</p>
            <Link className="button primary" to="/books">Continue shopping</Link>
          </div>
        </section>
      </main>
    )
  }

  if (!items.length) {
    return (
      <main className="shop-page">
        <section className="catalog">
          <div className="wrap content cart-empty">
            <h1 className="page-title">Checkout</h1>
            <p>Your cart is empty.</p>
            <Link className="button primary" to="/books">Browse books</Link>
          </div>
        </section>
      </main>
    )
  }

  const subtotal = items.reduce((sum, item) => sum + getDiscountedPrice(item.book) * item.quantity, 0)
  const total = subtotal + DELIVERY_CHARGE

  return (
    <main className="shop-page">
      <section className="catalog">
        <div className="wrap content">
          <div className="section-title"><div><h1 className="page-title">Checkout</h1><p>Enter your delivery details to place your order.</p></div></div>
          <div className="checkout-layout">
            <form className="checkout-page-form" onSubmit={placeOrder}>
              <label>Full Name<input name="name" autoComplete="name" required /></label>
              <label>Phone Number<input name="phone" type="tel" autoComplete="tel" pattern="[0-9+() -]{7,20}" required /></label>
              <label>Delivery Address<textarea name="address" autoComplete="street-address" rows="3" required /></label>
              <label>City<input name="city" autoComplete="address-level2" required /></label>
              <label>Payment Method
                <select name="payment" defaultValue="COD" required>
                  <option value="COD">Cash on Delivery (COD)</option>
                  <option value="JazzCash">JazzCash</option>
                  <option value="EasyPaisa">EasyPaisa</option>
                </select>
              </label>
              <button className="button primary place-order-button" type="submit">Place Order · {formatPrice(total)}</button>
            </form>
            <div>
              <OrderSummary items={items} />
              <p className="checkout-items-count">{items.length} item{items.length === 1 ? '' : 's'} in your order</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
