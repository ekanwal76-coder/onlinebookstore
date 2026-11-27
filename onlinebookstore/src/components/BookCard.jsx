import { useState } from 'react'
import { bookTags, formatPrice, getDiscountedPrice, getDiscountPercent, getRegularPrice } from '../data/catalog.js'

export function BookCover({ book, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!book.image || failed) {
    return (
      <div className={`book-cover-placeholder ${className}`} role="img" aria-label={`${book.title} cover unavailable`}>
        <span aria-hidden="true">▤</span>
        <span>Cover unavailable</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={book.image}
      alt={`${book.title} cover`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

export default function BookCard({
  book,
  isWishlisted = false,
  onToggleWishlist = () => {},
  onAddToCart,
  onSelect,
  showWishlist = true,
}) {
  const tag = bookTags.get(book.title)
  const isOnSale = getRegularPrice(book) > getDiscountedPrice(book)

  return (
    <article className="book-card">
      <div className={`book-card-cover${isOnSale ? ' is-on-sale' : ''}`}>
        <button className="book-detail-trigger book-cover-trigger" type="button" onClick={() => onSelect(book)} aria-label={`View ${book.title} details`}>
          <BookCover book={book} />
        </button>
        {isOnSale && <span className="book-sale-badge">SALE</span>}
        {tag && <span className={`book-tag ${tag === 'New' ? 'new' : 'best-seller'}`}>{tag}</span>}
        {showWishlist && (
          <button
            className={`wishlist-toggle${isWishlisted ? ' is-wishlisted' : ''}`}
            type="button"
            onClick={() => onToggleWishlist(book)}
            aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${book.title} ${isWishlisted ? 'from' : 'to'} wishlist`}
            aria-pressed={isWishlisted}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5-8.8 10-8.8 10s-8.8-5-8.8-10A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" /></svg>
          </button>
        )}
      </div>
      <div className="book-card-info">
        <h3 title={book.title}>
          <button className="book-detail-trigger title-trigger" type="button" onClick={() => onSelect(book)}>{book.title}</button>
        </h3>
        <p className="book-author">{book.author}</p>
        <div className="book-pricing">
          <p className="book-price">From {formatPrice(getDiscountedPrice(book))}</p>
          {getRegularPrice(book) > getDiscountedPrice(book) && <del className="book-old-price">{formatPrice(getRegularPrice(book))}</del>}
          {getRegularPrice(book) > getDiscountedPrice(book) && <span className="discount-label">{getDiscountPercent(book)}% OFF</span>}
        </div>
        <button className="add-to-cart" type="button" onClick={() => onAddToCart(book)}>Add to Cart</button>
      </div>
    </article>
  )
}
