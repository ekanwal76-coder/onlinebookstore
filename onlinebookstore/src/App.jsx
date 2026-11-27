import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import BookCard, { BookCover } from './components/BookCard.jsx'
import { books } from './data/books.js'
import {
  categoryLabels,
  categorySlug,
  formatPrice,
  getDiscountedPrice,
  getDiscountPercent,
  getRegularPrice,
  normalizeSearch,
  bookMatchesCategory,
 } from './data/catalog.js'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import './App.css'

const iconCategories = [
  { id: 'all', label: 'All', icon: '▦' },
  { id: 'novels', label: 'Novels', icon: '▤' },
  { id: 'islamic', label: 'Islamic', icon: '☪' },
  { id: 'history', label: 'History', icon: '⌛' },
  { id: 'self-help', label: 'Self-Help', icon: '✦' },
  { id: 'children', label: 'Kids', icon: '♧' },
  { id: 'poetry', label: 'Poetry', icon: '❝' },
  { id: 'best-sellers', label: 'Best Sellers', icon: '★' },
]

const headerCategories = [
  { id: 'all', label: 'Home' },
  { id: 'acca', label: 'ACCA' },
  { id: 'css', label: 'CSS Books' },
  { id: 'children', label: 'Children Books' },
  { id: 'novels', label: 'Novels' },
  { id: 'islamic', label: 'Islamic Books' },
]

const hamburgerCategories = [
  { id: 'a-level', label: 'A Levels' },
  { id: 'acca', label: 'ACCA' },
  { id: 'accounting', label: 'Accounting' },
  { id: 'children', label: 'Children Books' },
  { id: 'css', label: 'CSS Books' },
  { id: 'medical', label: 'Medical Books' },
  { id: 'novels', label: 'Novels' },
  { id: 'school', label: 'School Books' },
]

const sidebarCategories = [
  { id: 'all', label: 'All' },
  { id: 'novels', label: 'Novels' },
  { id: 'islamic', label: 'Islamic' },
  { id: 'history', label: 'History' },
  { id: 'self-help', label: 'Self-Help' },
  { id: 'children', label: 'Kids' },
  { id: 'poetry', label: 'Poetry' },
  { id: 'a-level', label: 'A Levels' },
  { id: 'acca', label: 'ACCA' },
  { id: 'css', label: 'CSS Books' },
  { id: 'medical', label: 'Medical Books' },
  { id: 'school', label: 'School Books' },
  { id: 'entry-test', label: 'Entry Test' },
]

const heroSlides = [
  { image: '/banners/professional-sale-banner.jpeg', alt: 'Professional bookstore banner' },
  { image: '/banners/daraz-mega-sale-banner.jpeg', alt: 'Mega book sale banner' },
  { image: '/banners/floating-books-banner.jpeg', alt: 'Floating books banner' },
]

const searchPlaceholders = [
  'Search ACCA books...',
  'Search CSS books...',
  'Search Novels...',
]

const buddyMoodCategories = {
  calm: ['Novels', 'Children Books', 'Dictionaries'],
  focused: ['ACCA', 'Accounting and Finance Books', 'A Levels', 'O Levels', 'CSS Books', 'Medical Books', 'University Books'],
  curious: ['Dictionaries', 'History', 'Novels', 'University Books', 'Medical Books'],
  motivated: ['ACCA', 'CSS Books', 'Entry Test', 'Home Jobs', 'A Levels', 'O Levels'],
}

const buddyPageCategories = {
  short: ['Children Books', 'Dictionaries', 'Home Jobs'],
  medium: ['Novels', 'School Books', 'Entry Test', 'CSS Books'],
  long: ['ACCA', 'Accounting and Finance Books', 'A Levels', 'O Levels', 'Medical Books', 'University Books', 'Law Books'],
}

const categoryNames = {
  all: 'All',
  'a-level': 'A Levels',
  acca: 'ACCA',
  accounting: 'Accounting and Finance Books',
  children: 'Children Books',
  css: 'CSS Books',
  dictionaries: 'Dictionaries',
  'entry-test': 'Entry Test',
  'best-sellers': 'Best Sellers',
  history: 'History',
  'home-jobs': 'Home Jobs',
  islamic: 'Islamic',
  'self-help': 'Self-Help',
  poetry: 'Poetry',
  law: 'Law Books',
  mbbs: 'Medical Books',
  medical: 'Medical Books',
  novels: 'Novels',
  'o-level': 'O Levels',
  other: 'Other Categories',
  sale: 'Sale',
  school: 'School Books',
  university: 'University Books',
  'under-1000': 'Under Rs. 1000',
}

function categoryName(value) {
  const categoryId = categorySlug(value)
  return categoryNames[categoryId] ?? 'All'
}

function getCategoryFromUrl() {
  const url = new URL(window.location.href)
  const routeCategory = url.pathname.match(/\/category\/([^/]+)/)?.[1]
  const requestedCategory = url.searchParams.get('category') ?? routeCategory
  return categoryName(requestedCategory)
}

function bookKey(book) {
  return `${book.category ?? 'featured'}::${book.title}::${book.author}`
}

function getSearchMatchScore(book, query) {
  const title = normalizeSearch(book.title)
  const author = normalizeSearch(book.author)
  if (title === query || author === query) return 0
  if (title.startsWith(query) || author.startsWith(query)) return 1
  if (title.includes(query) || author.includes(query)) return 2
  return null
}

function getBookBuddyRecommendations(mood, interest, pages) {
  return books
    .map(book => ({
      book,
      score: (book.category === interest ? 6 : 0) +
        (buddyMoodCategories[mood].includes(book.category) ? 2 : 0) +
        (buddyPageCategories[pages].includes(book.category) ? 1 : 0),
    }))
    .sort((left, right) => right.score - left.score || left.book.title.localeCompare(right.book.title))
    .slice(0, 3)
    .map(result => result.book)
}

function orderWhatsAppUrl(items, customer) {
  const total = items.reduce((sum, item) => sum + getDiscountedPrice(item.book) * item.quantity, 0)
  const lines = [
    'Assalam-o-Alaikum, I would like to order:',
    `Name: ${customer.name}`,
    `Contact Number: ${customer.phone}`,
    `Delivery Address: ${customer.address}`,
    '',
    'Order details:',
  ]
  items.forEach(item => {
    lines.push(`${item.book.title} x ${item.quantity} - ${formatPrice(getDiscountedPrice(item.book) * item.quantity)}`)
  })
  lines.push(`Total: ${formatPrice(total)}`)
  return `https://wa.me/923492174142?text=${encodeURIComponent(lines.join('\n'))}`
}

function Storefront() {
  const [selectedCategory, setSelectedCategory] = useState(() => getCategoryFromUrl() || 'All')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchPlaceholderIndex, setSearchPlaceholderIndex] = useState(0)
  const [suggestionsOpen, setSuggestionsOpen] = useState(false)
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [selectedBook, setSelectedBook] = useState(null)
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false)
  const [buddyMood, setBuddyMood] = useState('focused')
  const [buddyInterest, setBuddyInterest] = useState('ACCA')
  const [buddyPages, setBuddyPages] = useState('long')
  const [buddySubmitted, setBuddySubmitted] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [failedHeroSlides, setFailedHeroSlides] = useState([])
  const searchableBooks = books

  const visibleBooks = useMemo(() => {
    const query = normalizeSearch(searchTerm)
    const categoryBooks = searchableBooks.filter(book => {
  if (selectedCategory === 'All') return true;
  return bookMatchesCategory(book, selectedCategory)
})
    if (!query) return categoryBooks

    return categoryBooks
      .map(book => ({ book, score: getSearchMatchScore(book, query) }))
      .filter(result => result.score !== null)
      .sort((left, right) => left.score - right.score || left.book.title.localeCompare(right.book.title))
      .map(result => result.book)
  }, [searchTerm, searchableBooks, selectedCategory])
  const normalizedSearchTerm = normalizeSearch(searchTerm)
  const searchSuggestions = useMemo(() => {
    if (!normalizedSearchTerm) return []

    return searchableBooks
      .map(book => ({ book, score: getSearchMatchScore(book, normalizedSearchTerm) }))
      .filter(result => result.score !== null)
      .sort((left, right) => left.score - right.score || left.book.title.localeCompare(right.book.title))
      .map(result => result.book)
      .slice(0, 6)
  }, [normalizedSearchTerm, searchableBooks])
  const buddyRecommendations = useMemo(
    () => buddySubmitted ? getBookBuddyRecommendations(buddyMood, buddyInterest, buddyPages) : [],
    [buddyInterest, buddyMood, buddyPages, buddySubmitted],
  )

  useEffect(() => {
    const updateCategoryFromUrl = () => {
      setSelectedCategory(getCategoryFromUrl())
    }
    updateCategoryFromUrl()
    window.addEventListener('popstate', updateCategoryFromUrl)
    return () => window.removeEventListener('popstate', updateCategoryFromUrl)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSearchPlaceholderIndex(index => (index + 1) % searchPlaceholders.length)
    }, 120000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!cartOpen && !wishlistOpen && !selectedBook && !categoryMenuOpen) return undefined
    const closeOnEscape = event => {
      if (event.key !== 'Escape') return
      setCartOpen(false)
      setWishlistOpen(false)
      setSelectedBook(null)
      setCategoryMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [cartOpen, wishlistOpen, selectedBook, categoryMenuOpen])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide(index => (index + 1) % heroSlides.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + getDiscountedPrice(item.book) * item.quantity, 0)
  function selectCategory(value) {
    const categoryId = categorySlug(value) ?? categorySlug(value)
    const category = categoryNames[categoryId] ?? String(value)
    setSelectedCategory(category)
    setSearchTerm('')
    const url = new URL(window.location.href)
    url.searchParams.set('category', categoryId)
    window.history.pushState(null, '', url)
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  function addToCart(book) {
    const key = bookKey(book)
    setCart(current => {
      const currentItem = current.find(item => bookKey(item.book) === key)
      if (currentItem) {
        return current.map(item => bookKey(item.book) === key
          ? { ...item, quantity: item.quantity + 1 }
          : item)
      }
      return [...current, { book, quantity: 1 }]
    })
  }

  function changeQuantity(book, quantity) {
    setCart(current => current.map(item => bookKey(item.book) === bookKey(book)
      ? { ...item, quantity: Math.max(1, quantity) }
      : item))
  }

  function removeFromCart(book) {
    setCart(current => current.filter(item => bookKey(item.book) !== bookKey(book)))
  }

  function handleWhatsAppOrder(event) {
    event.preventDefault()
    const customer = {
      name: customerName.trim(),
      phone: customerPhone.trim(),
      address: customerAddress.trim(),
    }
    if (!customer.name || !customer.phone || !customer.address || !cart.length) return
    window.open(orderWhatsAppUrl(cart, customer), '_blank', 'noopener,noreferrer')
  }

  function handleHomepageOrder(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const customer = {
      name: String(formData.get('name') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      address: String(formData.get('address') ?? '').trim(),
    }
    const message = [
      'Assalam-o-Alaikum, I would like to place an order.',
      `Name: ${customer.name}`,
      `Phone Number: ${customer.phone}`,
      `Address: ${customer.address}`,
    ].join('\n')
    window.open(`https://wa.me/923492174142?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  function orderBookOnWhatsApp(book) {
    setCart(current => current.some(item => bookKey(item.book) === bookKey(book))
      ? current
      : [...current, { book, quantity: 1 }])
    setSelectedBook(null)
    setCartOpen(true)
  }

  function toggleWishlist(book) {
    const key = bookKey(book)
    setWishlist(current => current.some(item => bookKey(item) === key)
      ? current.filter(item => bookKey(item) !== key)
      : [...current, book])
  }

  function isWishlisted(book) {
    return wishlist.some(item => bookKey(item) === bookKey(book))
  }

  const renderBookCard = book => (
    <BookCard
      key={bookKey(book)}
      book={book}
      isWishlisted={isWishlisted(book)}
      onToggleWishlist={toggleWishlist}
      onAddToCart={addToCart}
      onSelect={setSelectedBook}
    />
  )

  const cartItems = cart.map(({ book, quantity }) => (
    <article className="cart-row" key={bookKey(book)}>
      <div className="cart-row-cover"><BookCover book={book} /></div>
      <div className="cart-row-info">
        <h3>{book.title}</h3>
        <p className="cart-item-price">
          {formatPrice(getDiscountedPrice(book))} each <del>{formatPrice(getRegularPrice(book))}</del>
          <span className="discount-label">{getDiscountPercent(book)}% OFF</span>
        </p>
        <div className="quantity-control">
          <button type="button" onClick={() => changeQuantity(book, quantity - 1)} aria-label={`Decrease ${book.title} quantity`}>−</button>
          <span>{quantity}</span>
          <button type="button" onClick={() => changeQuantity(book, quantity + 1)} aria-label={`Increase ${book.title} quantity`}>+</button>
        </div>
        <button className="remove-cart-item" type="button" onClick={() => removeFromCart(book)}>Remove</button>
      </div>
    </article>
  ))

  const detailCategoryId = selectedBook
    ? categorySlug(selectedBook.category) ?? selectedBook.categories?.map(categorySlug).find(Boolean) ?? 'novels'
    : ''
  const detailCategory = categoryLabels[detailCategoryId] ?? detailCategoryId
  const detailDescription = selectedBook?.description
    ?? (selectedBook
      ? `A ${detailCategory.toLowerCase()} selection by ${selectedBook.author}, published by ${selectedBook.publisher ?? 'Urdu Bazar'}.`
      : '')

  return (
    <>
      <div className="site-header">
        <div className="header-top-bar">
          <div className="wrap header-top-content">
            <span>Free Delivery on orders above Rs. 2000</span>
            <span aria-hidden="true">|</span>
            <a href="https://wa.me/923492174142" target="_blank" rel="noreferrer">WhatsApp: 0300-XXXXXXX</a>
          </div>
        </div>
        <header>
          <div className="wrap head">
            <a className="logo" href="/" aria-label="Urdu Bazar home">
              <span className="mark">U</span><span><b>Urdu Bazar</b><small>Books Home Delivery</small></span>
            </a>
            <button
              className="hamburger-button"
              type="button"
              onClick={() => setCategoryMenuOpen(true)}
              aria-label="Open shop categories"
              aria-expanded={categoryMenuOpen}
            >
              ☰
            </button>
            <form
              className="search"
              role="search"
              onSubmit={event => {
                event.preventDefault()
                setSuggestionsOpen(false)
              }}
            >
              <span className="search-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg></span>
              <input
                type="search"
                value={searchTerm}
                onChange={event => {
                  const value = event.target.value
                  setSearchTerm(value)
                  if (value.trim()) {
                    setSelectedCategory('All')
                    const url = new URL(window.location.href)
                    url.searchParams.set('category', 'all')
                    window.history.replaceState(null, '', url)
                  }
                  setSuggestionsOpen(true)
                }}
                onFocus={() => setSuggestionsOpen(Boolean(searchTerm.trim()))}
                onBlur={() => setSuggestionsOpen(false)}
                onKeyDown={event => {
                  if (event.key === 'Escape') setSuggestionsOpen(false)
                }}
                placeholder={searchPlaceholders[searchPlaceholderIndex]}
                aria-label="Search books"
                aria-expanded={suggestionsOpen && searchSuggestions.length > 0}
                aria-controls="book-search-suggestions"
              />
              <button type="submit" aria-label="Search">Search</button>
              {suggestionsOpen && searchSuggestions.length > 0 && (
                <div className="search-suggestions" id="book-search-suggestions" role="listbox" aria-label="Book suggestions">
                  {searchSuggestions.map(book => (
                    <button
                      type="button"
                      role="option"
                      key={bookKey(book)}
                      onMouseDown={event => event.preventDefault()}
                      onClick={() => {
                        setSearchTerm(book.title)
                        setSuggestionsOpen(false)
                      }}
                    >
                      <span>{book.title}</span>
                      <small>{book.author}</small>
                    </button>
                  ))}
                </div>
              )}
              {suggestionsOpen && normalizedSearchTerm && !searchSuggestions.length && (
                <div className="search-suggestions search-no-results" role="status">No books found.</div>
              )}
            </form>
            <div className="tools">
              <button className="tool" type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`}>
                🛒 Cart (<span>{cartCount}</span>)
              </button>
              <button
                className="tool wishlist-header-button"
                type="button"
                onClick={() => setWishlistOpen(true)}
                aria-label={`Open wishlist, ${wishlist.length} items`}
                aria-expanded={wishlistOpen}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5-8.8 10-8.8 10s-8.8-5-8.8-10A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" /></svg>
                Wishlist ({wishlist.length})
              </button>
            </div>
          </div>
        </header>
        <nav className="site-category-nav" aria-label="Book categories">
          <div className="wrap navrow">
            {headerCategories.map(category => (
              <a
                className={selectedCategory === categoryName(category.id) ? 'is-active' : ''}
                href="#catalog"
                key={category.id}
                aria-current={selectedCategory === categoryName(category.id) ? 'true' : undefined}
                onClick={event => {
                  event.preventDefault()
                  selectCategory(category.id)
                }}
              >
                {category.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <section className="category-icons-section" id="categories" aria-label="Book categories">
        <div className="wrap cats">
          {iconCategories.map(category => (
            <button
              className={`cat${selectedCategory === categoryName(category.id) ? ' is-active' : ''}`}
              key={category.id}
              type="button"
              onClick={() => selectCategory(category.id)}
              aria-pressed={selectedCategory === categoryName(category.id)}
            >
              <span className="cat-icon" aria-hidden="true">{category.icon}</span>
              <b>{category.label}</b>
            </button>
          ))}
        </div>
      </section>

      <section className="hero-carousel" aria-label="Featured promotions">
        <div className="hero-slider">
          <div className="hero-slide-track">
            {heroSlides.map((slide, slideIndex) => {
              const isActive = slideIndex === activeSlide
              const imageFailed = failedHeroSlides.includes(slideIndex)
              return (
                <article
                  className={`hero-slide${isActive ? ' is-active' : ''}`}
                  key={slide.image}
                  aria-hidden={!isActive}
                >
                  {imageFailed
                    ? <div className={`hero-image-fallback hero-image-fallback-${slideIndex}`} role="img" aria-label={`${slide.alt} unavailable`}>
                      <strong>Urdu Bazar Online</strong>
                      <span>Featured banner unavailable</span>
                    </div>
                    : <img
                      src={slide.image}
                      alt={slide.alt}
                      loading="eager"
                      decoding="async"
                      onError={() => setFailedHeroSlides(current => current.includes(slideIndex) ? current : [...current, slideIndex])}
                    />}
                </article>
              )
            })}
          </div>
          <button
            className="hero-arrow hero-arrow-left"
            type="button"
            onClick={() => setActiveSlide(index => (index - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous banner"
          >‹</button>
          <button
            className="hero-arrow hero-arrow-right"
            type="button"
            onClick={() => setActiveSlide(index => (index + 1) % heroSlides.length)}
            aria-label="Next banner"
          >›</button>
          <div className="hero-dots" role="group" aria-label="Choose banner">
            {heroSlides.map((slide, index) => (
              <button
                className={`hero-dot${activeSlide === index ? ' is-active' : ''}`}
                key={slide.image}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show banner ${index + 1}`}
                aria-pressed={activeSlide === index}
              />
            ))}
          </div>
        </div>
      </section>

      <main>
        <section className="catalog" id="catalog">
          <div className="wrap content">
            <h1 className="shop-category-title">Shop by Category</h1>
            <div className="catalog-grid">
              <aside className="side" aria-label="Book categories">
                <h3>Categories</h3>
                {sidebarCategories.map(category => (
                  <a
                    className={selectedCategory === categoryName(category.id) ? 'active' : ''}
                    href="#catalog"
                    key={category.id}
                    aria-current={selectedCategory === categoryName(category.id) ? 'true' : undefined}
                    onClick={event => {
                      event.preventDefault()
                      selectCategory(category.id)
                    }}
                  >
                    {category.label}
                  </a>
                ))}
              </aside>
              <div className="catalog-main">
                <p>Browse our {selectedCategory === 'All' ? 'all books' : selectedCategory} collection for students and book lovers.</p>
                <p className="note">Click Category Below to Search</p>
                <p className="book-filter-status" role="status">Showing: {selectedCategory} ({visibleBooks.length} books)</p>
                <div className="book-grid">
                  {visibleBooks.length
                    ? visibleBooks.map(renderBookCard)
                    : <div className="empty">No books are listed in this category yet.</div>}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <section className="ai-book-buddy-section ask-question-section" aria-labelledby="bookBuddyTitle">
        <div className="wrap content">
          <div className="ask-question-card ai-book-buddy-card">
            <div>
              <h2 id="bookBuddyTitle">AI se poocho, kaunsi kitab tumhare liye best hai?</h2>
              <p>Tell us your mood, interest, and preferred reading length for three suggestions from our store.</p>
            </div>
            <form
              className="ask-question-form"
              onSubmit={event => {
                event.preventDefault()
                setBuddySubmitted(true)
              }}
            >
              <label>
                Mood
                <select value={buddyMood} onChange={event => setBuddyMood(event.target.value)}>
                  <option value="calm">Calm</option>
                  <option value="focused">Focused</option>
                  <option value="curious">Curious</option>
                  <option value="motivated">Motivated</option>
                </select>
              </label>
              <label>
                Interest
                <select value={buddyInterest} onChange={event => setBuddyInterest(event.target.value)}>
                  <option value="ACCA">ACCA</option>
                  <option value="CSS Books">CSS</option>
                  <option value="Novels">Novels</option>
                  <option value="Children Books">Children</option>
                  <option value="Medical Books">Medical</option>
                  <option value="Accounting and Finance Books">Accounting</option>
                  <option value="A Levels">A Levels</option>
                  <option value="O Levels">O Levels</option>
                  <option value="School Books">School</option>
                  <option value="University Books">University</option>
                  <option value="Dictionaries">Dictionaries</option>
                  <option value="Law Books">Law</option>
                </select>
              </label>
              <label className="question-field">
                Pages / reading length
                <select value={buddyPages} onChange={event => setBuddyPages(event.target.value)}>
                  <option value="short">Short (under 200 pages)</option>
                  <option value="medium">Medium (200–400 pages)</option>
                  <option value="long">Long (over 400 pages)</option>
                </select>
              </label>
              <p className="question-field buddy-page-note">Page preference is an estimate based on category; actual page counts vary by edition.</p>
              <button className="button primary" type="submit">Find My Best 3 Books</button>
            </form>
            {buddySubmitted && (
              <div className="ai-book-buddy-results">
                <h3>Best 3 books for you</h3>
                <div className="book-grid">
                  {buddyRecommendations.map(renderBookCard)}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faqTitle">
        <div className="wrap content">
          <h2 id="faqTitle">Frequently Asked Questions</h2>
          <div className="faq-list">
            <details className="faq-item">
              <summary>How can I place an order?</summary>
              <p>Add books to your cart and choose Order on WhatsApp, or fill out the order form below.</p>
            </details>
            <details className="faq-item">
              <summary>Can I remove a book or change its quantity?</summary>
              <p>Yes. Open your cart to change a book&apos;s quantity or remove it before ordering.</p>
            </details>
            <details className="faq-item">
              <summary>Do you deliver across Pakistan?</summary>
              <p>Delivery is available across Pakistan. Delivery timing can vary by location.</p>
            </details>
            <details className="faq-item">
              <summary>How do I get help choosing a book?</summary>
              <p>Use AI Book Buddy to choose your mood, interest, and preferred reading length for three suggestions from our store.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="ask-question-section">
        <div className="wrap content">
          <div className="ask-question-card">
            <div>
              <h2>Place Your Order</h2>
              <p>Enter your delivery details and submit through WhatsApp.</p>
            </div>
            <form className="ask-question-form" onSubmit={handleHomepageOrder}>
              <label>
                Name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Phone Number
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              <label className="question-field">
                Address
                <textarea name="address" autoComplete="street-address" rows="3" required />
              </label>
              <button className="button whatsapp-order" type="submit">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.83 11.83 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.16 1.6 5.97L.12 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.89-11.88a11.8 11.8 0 0 0-3.48-8.44ZM12.1 21.78a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.47 4.45-9.92 9.92-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.45-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35Z" /></svg>
                Submit via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer id="site-footer">
        <div className="wrap foot">
          <div>
            <h3>Urdu Bazar Online</h3>
            <p>Books for students and book lovers, delivered to your doorstep.</p>
          </div>
          <div>
            <h3>Information</h3>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="mailto:support@urdubazar.pk">Email support</a>
            <a href="https://wa.me/923492174142" target="_blank" rel="noreferrer">WhatsApp support</a>
          </div>
        </div>
        <div className="copy">© 2026 Urdu Bazar Online. All rights reserved.</div>
      </footer>

      <a
        className="floating-whatsapp"
        href="https://wa.me/923492174142"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.83 11.83 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.16 1.6 5.97L.12 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.89-11.88a11.8 11.8 0 0 0-3.48-8.44ZM12.1 21.78a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.47 4.45-9.92 9.92-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.45-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35Z" />
        </svg>
      </a>

      {categoryMenuOpen && (
        <div
          className="category-menu-overlay"
          role="presentation"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setCategoryMenuOpen(false)
          }}
        >
          <aside className="category-menu-drawer" role="dialog" aria-modal="true" aria-labelledby="categoryMenuTitle">
            <div className="drawer-head">
              <h2 id="categoryMenuTitle">Shop by Category</h2>
              <button className="drawer-close" type="button" onClick={() => setCategoryMenuOpen(false)} aria-label="Close categories">×</button>
            </div>
            <div className="category-menu-list">
              {hamburgerCategories.map(category => (
                <button
                  className={selectedCategory === categoryName(category.id) ? 'active' : ''}
                  key={category.id}
                  type="button"
                  onClick={() => {
                    selectCategory(category.id)
                    setCategoryMenuOpen(false)
                  }}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}

      {cartOpen && (
        <div className="drawer-overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setCartOpen(false) }}>
          <aside className="side-drawer" role="dialog" aria-modal="true" aria-labelledby="cartDialogTitle">
            <div className="drawer-head"><h2 id="cartDialogTitle">Your cart</h2><button className="drawer-close" type="button" onClick={() => setCartOpen(false)} aria-label="Close cart">×</button></div>
            <div className="drawer-content">
              {cart.length ? <>
                {cartItems}
                <form id="checkout-details-form" className="checkout-form" onSubmit={handleWhatsAppOrder}>
                  <h3>Delivery details (required)</h3>
                  <label>Name<input name="customerName" type="text" autoComplete="name" placeholder="Enter your full name" value={customerName} onChange={event => setCustomerName(event.target.value)} required /></label>
                  <label>Contact Number<input name="customerPhone" type="tel" autoComplete="tel" placeholder="e.g. 03XX XXXXXXX" value={customerPhone} onChange={event => setCustomerPhone(event.target.value)} required /></label>
                  <label>Delivery Address<textarea name="customerAddress" autoComplete="street-address" placeholder="House number, street, city" rows="3" value={customerAddress} onChange={event => setCustomerAddress(event.target.value)} required /></label>
                </form>
              </> : <p className="empty">Your cart is empty</p>}
            </div>
            <div className="drawer-footer">
              <div className="cart-total"><span>Total</span><strong>{formatPrice(cartTotal)}</strong></div>
              <button className="button whatsapp-order" type="submit" form="checkout-details-form" disabled={!cart.length}>Order on WhatsApp</button>
            </div>
          </aside>
        </div>
      )}

      {wishlistOpen && (
        <div className="drawer-overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setWishlistOpen(false) }}>
          <aside className="side-drawer" role="dialog" aria-modal="true" aria-labelledby="wishlistDialogTitle">
            <div className="drawer-head"><h2 id="wishlistDialogTitle">Your wishlist</h2><button className="drawer-close" type="button" onClick={() => setWishlistOpen(false)} aria-label="Close wishlist">×</button></div>
            <div className="drawer-content wishlist-items">
              {wishlist.length
                ? <div className="book-grid">{wishlist.map(renderBookCard)}</div>
                : <p className="empty">Your wishlist is empty.</p>}
            </div>
          </aside>
        </div>
      )}

      {selectedBook && (
        <div className="dialog-overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedBook(null) }}>
          <section className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="bookDetailTitle">
            <div className="drawer-head"><h2 id="bookDetailTitle">{selectedBook.title}</h2><button className="drawer-close" type="button" onClick={() => setSelectedBook(null)} aria-label="Close book details">×</button></div>
            <div className="detail-content">
              <div className="detail-cover"><BookCover book={selectedBook} /></div>
              <div className="detail-info">
                <p className="detail-author">Author: {selectedBook.author}</p>
                <p className="detail-price">
                  From {formatPrice(getDiscountedPrice(selectedBook))}{' '}
                  <del>{formatPrice(getRegularPrice(selectedBook))}</del>{' '}
                  <span className="discount-label">{getDiscountPercent(selectedBook)}% OFF</span>
                </p>
                <p className="detail-category">Category: {detailCategory}</p>
                <p className="detail-description">{detailDescription}</p>
                <button className="add-to-cart detail-add" type="button" onClick={() => { addToCart(selectedBook); setSelectedBook(null) }}>Add to Cart</button>
                <button className="button whatsapp-order" type="button" onClick={() => orderBookOnWhatsApp(selectedBook)}>Order on WhatsApp</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="*" element={<Storefront />} />
    </Routes>
  )
}
