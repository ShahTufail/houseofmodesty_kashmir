import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import LaunchBanner from '../components/LaunchBanner.jsx'
import RevealCard from '../components/RevealCard.jsx'
import useLaunchClock from '../hooks/useLaunchClock.js'

function HomePage() {
  const { isLaunched, remainingMs } = useLaunchClock()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.state?.scrollToCollection) {
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.pathname, location.state, navigate])

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A WINTER STORY IN THE MAKING</div>
          <h1>
            {isLaunched ? <>The winter<br /><em>abaya edit.</em></> : <>A little<br /><em>mystery.</em></>}
          </h1>
          <p className="hero-description">
            {isLaunched
              ? 'Meet considered layers for cooler days, made to move with grace from morning light to evening plans.'
              : 'Something thoughtfully made is on its way. A new season in modest dressing begins soon.'}
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/" state={{ scrollToCollection: true }}>
              {isLaunched ? 'Explore the collection' : 'The unveiling'} <span aria-hidden="true">↗</span>
            </Link>
            <span className="handwritten">made with intention</span>
          </div>
          <div className="hero-footnote">
            <span>20 DEC · 12 PM IST</span>
            <span>{isLaunched ? 'NOW UNVEILED' : 'A DATE TO REMEMBER'}</span>
          </div>
        </div>
        <RevealCard isLaunched={isLaunched} />
        <span className="hero-side-note" aria-hidden="true">HOUSE OF MODESTY · A WINTER STORY ·</span>
      </section>

      <LaunchBanner isLaunched={isLaunched} remainingMs={remainingMs} />

      <section className="collection-section" id="collection">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> A NOTE FROM THE HOUSE</div>
            <h2>{isLaunched
              ? <>A softer kind<br /><em>of statement.</em></>
              : <>Considered<br /><em>in every way.</em></>}
            </h2>
          </div>
          <p>
            {isLaunched
              ? 'The Winter Abaya Edit brings together graceful silhouettes, considered details and layers made for the season.'
              : 'Thoughtful details, graceful design and a little something we cannot wait to share. Join us for the first look on 20 December.'}
          </p>
        </div>
        <div className="collection-strip">
          <img
            className="strip-image"
            src={isLaunched ? '/winter-collection.svg' : '/winter-reveal-box.svg'}
            alt={isLaunched ? 'The newly unveiled winter collection' : 'A wrapped keepsake waiting to be opened'}
          />
          <div className="strip-copy">
            <span className="strip-index">{isLaunched ? 'THE WINTER WARDROBE, CONSIDERED' : 'A WINTER WARDROBE, ON ITS WAY'}</span>
            <p>{isLaunched
              ? <>Made for the<br /><em>moments between.</em></>
              : <>Good things take<br /><em>a little unfolding.</em></>}
            </p>
            <Link to="/contact" className="text-link">Meet the house <span aria-hidden="true">↗</span></Link>
          </div>
          <span className="strip-flower" aria-hidden="true">✳</span>
        </div>
      </section>
    </main>
  )
}

export default HomePage
