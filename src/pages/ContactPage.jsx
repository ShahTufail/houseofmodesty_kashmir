import { BRAND } from '../config/brand.js'
import QRCode from '../components/QRCode.jsx'

const CONTACT_LINKS = [
  { label: 'Google Maps', href: BRAND.googleMaps, icon: '📍' },
  { label: 'Instagram', href: BRAND.instagramUrl, icon: '📸' },
  { label: 'Website', href: BRAND.website, icon: '🌐' },
  { label: 'WhatsApp', href: `https://wa.me/${BRAND.phone.replace(/[^0-9]/g, '')}`, icon: '💬' },
  { label: 'Email', href: `mailto:${BRAND.email}`, icon: '✉️' },
]

function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-intro">
        <div className="eyebrow"><span className="eyebrow-line" /> WE’RE ALL EARS</div>
        <h1>Say <em>Assalam u Alaikum.</em></h1>
        <p>Questions, kind words, or just a little note? We’d love to hear from you.</p>
      </section>
      <section className="contact-grid">
        <div className="contact-note">
          <span className="contact-number">01 — LET’S TALK</span>
          <h2>There’s always<br />room for a Sala'm & a Follow.</h2>
          <p>Find us on Instagram for updates, first looks and a little more from the house.</p>
          <a className="button button-dark" href={BRAND.instagramUrl} target="_blank" rel="noreferrer">
            @{BRAND.instagram} <span aria-hidden="true">↗</span>
          </a>
          <span className="contact-signoff">With love, House of Modesty</span>
        </div>
        <div className="qr-panel">
          <div className="qr-heading"><span>SCAN FOR MORE INFO</span><span aria-hidden="true">✳</span></div>
          <div className="qr-frame">
            <QRCode />
          </div>
          <h3>Find us on Instagram</h3>
          <p>@{BRAND.instagram}</p>
          <span className="scanner-status"><span className="status-dot" /> INSTAGRAM QR</span>
        </div>
      </section>

      <section className="contact-card-section">
        <div className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH</div>
        <h2>Reach the Studio</h2>
        <div className="contact-card-grid">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="button button-glass"
              aria-label={link.label}
            >
              <span aria-hidden="true">{link.icon}</span>
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <div className="contact-details">
          <p><strong>Address:</strong> {BRAND.address}</p>
          <p><strong>Phone:</strong> {BRAND.phone} / +91 9018293948</p>
          <p><strong>Email:</strong> {BRAND.email}</p>
        </div>
      </section>
    </main>
  )
}

export default ContactPage
