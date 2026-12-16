import { BRAND } from '../config/brand.js'
import QRCode from '../components/QRCode.jsx'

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
          <h2>There’s always<br />room for a Salaa'm.</h2>
          <p>Find us on Instagram for updates, first looks and a little more from the house.</p>
          <a className="button button-dark" href={BRAND.instagramUrl} target="_blank" rel="noreferrer">
            @{BRAND.instagram} <span aria-hidden="true">↗</span>
          </a>
          <span className="contact-signoff">With love, H/M</span>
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
    </main>
  )
}

export default ContactPage
