import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <main className="shop-page">
      <section className="catalog">
        <article className="wrap content information-page">
          <p className="terms-eyebrow">ABOUT US</p>
          <h1 className="page-title">Books for every reader</h1>
          <p>Urdu Bazar Online is a Pakistan-based bookstore for students, professionals, and book lovers. Browse novels, school books, exam guides, and more, with delivery across Pakistan.</p>
          <p>Need help finding a title or placing an order? Our team is happy to help.</p>
          <Link className="button primary" to="/books">Browse all books</Link>
        </article>
      </section>
    </main>
  )
}
