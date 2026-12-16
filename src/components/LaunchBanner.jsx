import { BRAND } from '../config/brand.js'
import Countdown from './Countdown.jsx'

function LaunchBanner({ isLaunched, remainingMs }) {
  return (
    <section className="launch-banner" aria-labelledby="launch-title">
      <div className="launch-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> THE FIRST COLLECTION</div>
        <h2 id="launch-title">
          {isLaunched ? BRAND.collectionAfterLaunch : BRAND.collectionBeforeLaunch}
        </h2>
        <p>Unveiling <time dateTime={BRAND.launchAt}>{BRAND.launchLabel}</time></p>
      </div>
      <Countdown isLaunched={isLaunched} remainingMs={remainingMs} />
    </section>
  )
}

export default LaunchBanner
