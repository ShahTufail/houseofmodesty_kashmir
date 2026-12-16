import { BRAND } from '../config/brand.js'

function Countdown({ isLaunched, remainingMs }) {
  if (isLaunched) {
    return <p className="countdown-live">The unveiling begins now.</p>
  }

  const remainingSeconds = Math.floor(remainingMs / 1_000)
  const days = Math.floor(remainingSeconds / 86_400)
  const hours = Math.floor((remainingSeconds % 86_400) / 3_600)
  const minutes = Math.floor((remainingSeconds % 3_600) / 60)
  const seconds = remainingSeconds % 60

  return (
    <div className="countdown" role="timer" aria-label={`Countdown to ${BRAND.launchLabel}`}>
      {[
        ['days', days],
        ['hours', hours],
        ['minutes', minutes],
        ['seconds', seconds],
      ].map(([label, value]) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-value">{String(value).padStart(2, '0')}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

export default Countdown
