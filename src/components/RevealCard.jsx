function RevealCard({ isLaunched }) {
  return (
    <div className={`reveal-card${isLaunched ? ' is-revealed' : ''}`}>
      {isLaunched ? (
        <>
          <img
            className="reveal-image"
            src="/hooded_abaya_premium.webp"
            alt="Hooded premium abaya"
            loading="eager"
            decoding="async"
          />
          <div className="image-caption">
            <span>THE WINTER ABAYA EDIT</span>
            <span>NOW UNVEILED</span>
          </div>
          <span className="image-stamp" aria-hidden="true">H/M<br /><span>WINTER 2026</span></span>
        </>
      ) : (
        <>
          <img
            className="reveal-box-image"
            src="/winter-reveal-box.svg"
            alt="A closed keepsake box wrapped in ribbon"
            loading="eager"
            decoding="async"
          />
          <div className="reveal-veil" aria-hidden="true" />
          <div className="image-caption">
            <span>A LITTLE SOMETHING IS ON ITS WAY</span>
            <span>20 DEC · 12 PM IST</span>
          </div>
          <div className="reveal-message">
            <span className="reveal-icon" aria-hidden="true">✳</span>
            <span>Some things are worth waiting for.</span>
          </div>
          <span className="image-stamp" aria-hidden="true">H/M<br /><span>WINTER 2026</span></span>
        </>
      )}
    </div>
  );
}

export default RevealCard;
