export default function ContactPage() {
  return (
    <main className="shop-page">
      <section className="catalog">
        <article className="wrap content information-page">
          <p className="terms-eyebrow">CUSTOMER SUPPORT</p>
          <h1 className="page-title">Contact Urdu Bazar</h1>
          <p>Questions about a book, an order, or delivery? Get in touch and we will be glad to help.</p>
          <div className="contact-options">
            <a className="contact-option" href="mailto:support@urdubazar.pk">
              <strong>Email</strong><span>support@urdubazar.pk</span>
            </a>
            <a className="contact-option" href="tel:+923492174142">
              <strong>Phone</strong><span>0349 2174142</span>
            </a>
            <a className="contact-option" href="https://wa.me/923492174142" target="_blank" rel="noreferrer">
              <strong>WhatsApp</strong><span>Chat with our support team</span>
            </a>
          </div>
        </article>
      </section>
    </main>
  )
}
