import { Link } from 'react-router-dom'
import { BRAND } from '../config/brand.js'
import BrandMark from './BrandMark.jsx'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <BrandMark />
      <span>A winter story, thoughtfully told. © 2026 {BRAND.name}</span>
      <Link to="/contact">Come say Assalam u Alaikum <span aria-hidden="true">↗</span></Link>
    </footer>
  )
}

export default SiteFooter
