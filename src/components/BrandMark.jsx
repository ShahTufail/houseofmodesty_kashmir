import { Link } from 'react-router-dom'
import { BRAND } from '../config/brand.js'

function BrandMark() {
  return (
    <Link className="brand" to="/" aria-label={`${BRAND.name} home`}>
      <img className="brand-logo" src={BRAND.logo} alt={`${BRAND.name} logo`} />
    </Link>
  )
}

export default BrandMark
