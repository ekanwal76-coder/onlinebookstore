import { useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { books } from '../data/books.js'
import { bookSlug, normalizeSearch } from '../data/catalog.js'
import { useCart } from '../context/CartContext.jsx'

function SearchBox() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const normalizedQuery = normalizeSearch(query)
  const suggestions = useMemo(() => {
    if (!normalizedQuery) return []

    return books
      .map(book => {
        const title = normalizeSearch(book.title)
        const author = normalizeSearch(book.author)
        const score = title === normalizedQuery ? 0
          : author === normalizedQuery ? 1
            : title.startsWith(normalizedQuery) ? 2
              : author.startsWith(normalizedQuery) ? 3
                : 4
        return { book, title, author, score }
      })
      .filter(result => result.title.includes(normalizedQuery) || result.author.includes(normalizedQuery))
      .sort((left, right) => left.score - right.score || left.book.title.localeCompare(right.book.title))
      .slice(0, 6)
  }, [normalizedQuery])

  function submitSearch(event) {
    event.preventDefault()
    if (!query.trim()) return
    setIsOpen(false)
    navigate(`/books?search=${encodeURIComponent(query.trim())}`)
  }

  function openBook(book) {
    setIsOpen(false)
    setQuery('')
    navigate(`/books/${bookSlug(book)}`)
  }

  return (
    <form className="search" role="search" onSubmit={submitSearch}>
      <span className="search-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
      </span>
      <input
        type="search"
        value={query}
        onChange={event => { setQuery(event.target.value); setIsOpen(true) }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={event => { if (event.key === 'Escape') setIsOpen(false) }}
        placeholder="Search books or authors..."
        aria-label="Search books or authors"
        aria-expanded={isOpen && suggestions.length > 0}
        aria-controls="book-search-suggestions"
      />
      <button type="submit" aria-label="Search">Search</button>
      {isOpen && suggestions.length > 0 && (
        <div className="search-suggestions" id="book-search-suggestions" role="listbox" aria-label="Book suggestions">
          {suggestions.map(({ book }) => (
            <button type="button" role="option" key={bookSlug(book)} onClick={() => openBook(book)}>
              <span>{book.title}</span>
              <small>{book.author}</small>
            </button>
          ))}
        </div>
      )}
      {isOpen && normalizedQuery && !suggestions.length && (
        <div className="search-suggestions search-no-results" role="status">No books found.</div>
      )}
    </form>
  )
}

function SiteHeader() {
  const { cartCount } = useCart()

  return (
    <div className="site-header">
      <div className="top">
        <div className="wrap">
          <Link to="/contact">Contact support</Link>
          <a href="tel:+923492174142">☎ <strong>0349 2174142</strong></a>
          <Link to="/about">About Urdu Bazar</Link>
        </div>
      </div>
      <header>
        <div className="wrap head">
          <Link className="logo" to="/" aria-label="Urdu Bazar Online home">
            <span className="mark">U</span><span><b>Urdu Bazar Online</b><small>Books Home Delivery</small></span>
          </Link>
          <SearchBox />
          <div className="tools">
            <Link className="tool" to="/cart" aria-label={`Open cart, ${cartCount} items`}>
              🛒 Cart (<span>{cartCount}</span>)
            </Link>
            <a className="tool whatsapp" href="https://wa.me/923492174142" target="_blank" rel="noreferrer">◉ Chat on WhatsApp</a>
          </div>
        </div>
        <nav className="site-links" aria-label="Main navigation">
          <div className="wrap site-links-inner">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/books">Books</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/cart">Cart ({cartCount})</NavLink>
          </div>
        </nav>
      </header>
    </div>
  )
}

function SiteFooter() {
  return (
    <footer id="help">
      <div className="wrap foot">
        <div>
          <h3>Urdu Bazar Online</h3>
          <p>Pakistan&apos;s online bookstore for students and book lovers. Find study guides, textbooks, novels and more.</p>
        </div>
        <div>
          <h3>Information</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/terms#privacy-policy">Privacy policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>
        <div>
          <h3>Customer service</h3>
          <Link to="/contact">Contact us</Link>
          <a href="mailto:support@urdubazar.pk">Email support</a>
          <a href="https://wa.me/923492174142" target="_blank" rel="noreferrer">WhatsApp support</a>
        </div>
        <div>
          <h3>Shop</h3>
          <Link to="/books">Browse books</Link>
          <Link to="/cart">Your cart</Link>
          <Link to="/checkout">Checkout</Link>
        </div>
      </div>
      <div className="copy">© 2026 Urdu Bazar Online. All rights reserved.</div>
    </footer>
  )
}

export default function SiteLayout() {
  return (
    <>
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </>
  )
}
