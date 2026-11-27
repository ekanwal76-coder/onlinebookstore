import { Link, useNavigate, useParams } from 'react-router-dom'
import { BookCover } from '../components/BookCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import { books } from '../data/books.js'
import { bookSlug, categoryLabels, formatPrice, getDiscountedPrice, getRegularPrice } from '../data/catalog.js'

export default function BookDetailsPage() {
  const { bookSlug: requestedSlug } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const book = books.find(item => bookSlug(item) === requestedSlug)

  if (!book) {
    return (
      <main className="shop-page">
        <section className="catalog">
          <div className="wrap content">
            <h1 className="page-title">Book not found</h1>
            <Link className="button primary" to="/books">Browse books</Link>
          </div>
        </section>
      </main>
    )
  }

  const category = categoryLabels[book.category] ?? book.category
  const description = book.description
    ?? `${book.title} by ${book.author}. ${book.publisher ? `Published by ${book.publisher}.` : ''} Browse more books in ${category}.`

  function buyNow() {
    addToCart(book)
    navigate('/checkout')
  }

  return (
    <main className="shop-page">
      <section className="catalog">
        <div className="wrap content">
          <div className="book-detail-page">
            <div className="book-detail-page-cover"><BookCover book={book} /></div>
            <div className="book-detail-page-info">
              <p className="terms-eyebrow">{category}</p>
              <h1>{book.title}</h1>
              <p className="book-detail-page-author">By {book.author}</p>
              <div className="book-detail-page-price">
                <strong>{formatPrice(getDiscountedPrice(book))}</strong>
                {getRegularPrice(book) > getDiscountedPrice(book) && <del>{formatPrice(getRegularPrice(book))}</del>}
              </div>
              <p className="book-detail-page-description">{description}</p>
              <div className="book-detail-page-actions">
                <button className="button primary" type="button" onClick={() => addToCart(book)}>Add to Cart</button>
                <button className="button secondary" type="button" onClick={buyNow}>Buy Now</button>
              </div>
              <p className="book-delivery-note">Delivery available across Pakistan. Cash on Delivery available.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
