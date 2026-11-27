import { Link } from 'react-router-dom'

const termsSections = [
  {
    title: 'General Terms',
    content: 'By placing an order with Urdu Bazar Online, you agree to these terms. Please provide accurate contact and delivery details so we can process your order. Agar kisi cheez ke baare mein sawal ho, order se pehle hum se rabta karein.',
  },
  {
    title: 'Orders & Payment',
    content: 'You can pay through Cash on Delivery (COD), JazzCash, or EasyPaisa. Online payment details will be shared with you when your order is confirmed. Order place karte waqt apni details check kar lein.',
  },
  {
    title: 'Delivery',
    content: 'Orders are usually delivered within 3-5 working days. Same-day delivery may be available in Bahawalpur, subject to availability. Delivery ka waqt location aur courier service ke mutabiq thora different ho sakta hai.',
  },
  {
    title: 'Returns & Exchange',
    content: 'You may request a return or exchange within 7 days of receiving your order, only if the product is damaged. The product must be in its original packing. Please contact support and share your order details to request help.',
  },
  {
    title: 'Privacy Policy',
    content: 'We respect your privacy. Your personal information will not be shared with others. Hum aapki details sirf order aur customer support ke liye use karte hain.',
  },
]

export default function Terms() {
  return (
    <div className="terms-page">
      <div className="site-header">
        <div className="top">
          <div className="wrap terms-top-links">
            <Link to="/">Back to store</Link>
            <a href="mailto:support@urdubazar.pk">support@urdubazar.pk</a>
          </div>
        </div>
        <header className="wrap terms-header">
          <Link className="logo" to="/" aria-label="Urdu Bazar Online home">
            <span className="mark">U</span>
            <span><b>Urdu Bazar Online</b><small>Books Home Delivery</small></span>
          </Link>
          <span className="terms-header-label">Terms &amp; Conditions</span>
        </header>
        <nav className="terms-nav" aria-label="Page navigation">
          <div className="wrap"><Link to="/">Home</Link><span aria-current="page">Terms &amp; Conditions</span></div>
        </nav>
      </div>

      <main className="terms-main">
        <article className="terms-content">
          <p className="terms-eyebrow">URDU BAZAR ONLINE</p>
          <h1>Terms &amp; Conditions</h1>
          <p className="terms-intro">Please read these simple guidelines before placing your order. By shopping with us, aap in terms se agree karte hain.</p>

          {termsSections.map(section => (
            <section className="terms-section" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.content}</p>
            </section>
          ))}

          <section className="terms-section">
            <h2>Contact</h2>
            <p>If you need help or have a question, email us at <a href="mailto:support@urdubazar.pk">support@urdubazar.pk</a>.</p>
          </section>

          <p className="terms-updated">Last Updated: 27 Nov 2026</p>
        </article>
      </main>

      <footer className="terms-footer">
        <div className="wrap foot">
          <div>
            <h3>Urdu Bazar Online</h3>
            <p>Pakistan&apos;s online bookstore for students and book lovers. Books delivered to your doorstep.</p>
          </div>
          <div>
            <h3>Information</h3>
            <Link to="/">Home</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>Terms &amp; Conditions</span>
          </div>
          <div>
            <h3>Customer service</h3>
            <a href="mailto:support@urdubazar.pk">support@urdubazar.pk</a>
          </div>
          <div>
            <h3>Delivery</h3>
            <p>Across Pakistan, including same-day delivery in Bahawalpur where available.</p>
          </div>
        </div>
        <div className="copy">© 2026 Urdu Bazar Online. All rights reserved.</div>
      </footer>
    </div>
  )
}
