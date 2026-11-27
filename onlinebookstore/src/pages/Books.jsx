import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import { books } from '../data/books.js'
import {
  bookMatchesCategory,
  bookSlug,
  getDiscountedPrice,
  normalizeSearch,
  quickCategories,
} from '../data/catalog.js'

export default function BooksPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('featured')
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const searchTerm = searchParams.get('search') ?? ''
  const normalizedQuery = normalizeSearch(searchTerm)
  const visibleBooks = useMemo(() => {
    const filtered = books.filter(book =>
      bookMatchesCategory(book, selectedCategory) &&
      (!normalizedQuery ||
        normalizeSearch(book.title).includes(normalizedQuery) ||
        normalizeSearch(book.author).includes(normalizedQuery))
    )

    return filtered.sort((left, right) => {
      if (sortOrder === 'price-low') return getDiscountedPrice(left) - getDiscountedPrice(right)
      if (sortOrder === 'price-high') return getDiscountedPrice(right) - getDiscountedPrice(left)
      if (sortOrder === 'az') return left.title.localeCompare(right.title)
      return 0
    })
  }, [normalizedQuery, selectedCategory, sortOrder])

  return (
    <main className="shop-page">
      <section className="catalog">
        <div className="wrap content">
          <div className="section-title">
            <div>
              <h1 className="page-title">{searchTerm ? `Search: ${searchTerm}` : 'Browse Books'}</h1>
              <p>{visibleBooks.length} books found</p>
            </div>
            <label className="sort-control">
              <span>Sort by</span>
              <select value={sortOrder} onChange={event => setSortOrder(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="az">A-Z</option>
              </select>
            </label>
          </div>
          <div className="page-category-list" aria-label="Filter books by category">
            {quickCategories.map(category => (
              <button
                className={`page-category-button${selectedCategory === category.id ? ' is-active' : ''}`}
                key={category.id}
                type="button"
                aria-pressed={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <div className="book-grid">
            {visibleBooks.length
              ? visibleBooks.map(book => (
                <BookCard
                  key={bookSlug(book)}
                  book={book}
                  showWishlist={false}
                  onAddToCart={addToCart}
                  onSelect={selected => navigate(`/books/${bookSlug(selected)}`)}
                />
              ))
              : <div className="empty">No books found for this category or search.</div>}
          </div>
        </div>
      </section>
    </main>
  )
}
