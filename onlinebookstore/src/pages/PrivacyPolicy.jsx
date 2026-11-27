import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  return (
    <div className="terms-page">
      <div className="site-header">
        <header className="wrap terms-header">
          <Link className="logo" to="/" aria-label="Urdu Bazar Online home">
            <span className="mark">U</span>
            <span><b>Urdu Bazar Online</b><small>Books Home Delivery</small></span>
          </Link>
          <span className="terms-header-label">Privacy Policy</span>
        </header>
        <nav className="terms-nav" aria-label="Page navigation">
          <div className="wrap"><Link to="/">Home</Link><span aria-current="page">Privacy Policy</span></div>
        </nav>
      </div>

      <main className="terms-main">
        <article className="terms-content">
          <p className="terms-eyebrow">URDU BAZAR ONLINE</p>
          <h1>Privacy Policy</h1>
          <p className="terms-intro">We respect your privacy and handle your personal information responsibly.</p>

          <section className="terms-section">
            <h2>Information We Use</h2>
            <p>We use the name, phone number, and delivery address you provide to process and deliver your order and to contact you about it.</p>
          </section>
          <section className="terms-section">
            <h2>How We Use Your Information</h2>
            <p>Your information is used only for order fulfilment and customer support. We do not sell or share your personal information with others for marketing.</p>
          </section>
          <section className="terms-section">
            <h2>Questions</h2>
            <p>For questions about this policy, contact us at <a href="mailto:support@urdubazar.pk">support@urdubazar.pk</a>.</p>
          </section>

          <p className="terms-updated">Last Updated: 27 Nov 2026</p>
        </article>
      </main>

      <footer className="terms-footer">
        <div className="wrap foot">
          <div><h3>Information</h3><Link to="/terms">Terms &amp; Conditions</Link><Link to="/">Back to store</Link></div>
          <div><h3>Customer service</h3><a href="mailto:support@urdubazar.pk">support@urdubazar.pk</a></div>
        </div>
        <div className="copy">© 2026 Urdu Bazar Online. All rights reserved.</div>
      </footer>
    </div>
  )
}
