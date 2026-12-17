import { Link, NavLink } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'

function SiteHeader() {
  return (
    <header className="site-header">
      <BrandMark />
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <Link to="/" state={{ scrollToCollection: true }}>Winter edit</Link>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/catalog">Catalog</NavLink>
      </nav>
      <Link className="header-note" to="/contact">
        <span className="status-dot" /> 20 DEC · 12 PM IST
      </Link>
    </header>
  )
}

export default SiteHeader
