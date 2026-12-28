import './lets-talk-cta.css'

export function LetsTalkCTA({ variant = 'hero', size = 'large', href = '/contact', className = '' }) {
  return (
    <a
      className={`lets-talk-cta lets-talk-cta--${variant} lets-talk-cta--${size} ${className}`.trim()}
      href={href}
      aria-label="Let’s talk"
    >
      {variant === 'footer' ? (
        <svg className="lets-talk-cta__arrow" viewBox="0 0 640 640" aria-hidden="true">
          <path d="M342.6 41.4C330.1 28.9 309.8 28.9 297.3 41.4L169.3 169.4C156.8 181.9 156.8 202.2 169.3 214.7C181.8 227.2 202.1 227.2 214.6 214.7L288 141.3L288 576C288 593.7 302.3 608 320 608C337.7 608 352 593.7 352 576L352 141.3L425.4 214.7C437.9 227.2 458.2 227.2 470.7 214.7C483.2 202.2 483.2 181.9 470.7 169.4L342.7 41.4z" />
        </svg>
      ) : variant === 'events' ? (
        <span className="lets-talk-cta__arrow" aria-hidden="true">↗</span>
      ) : (
        <svg className="lets-talk-cta__arrow" viewBox="0 0 24 25" fill="none" aria-hidden="true">
          <path
            d="M20.037 3.656C18.189 5.352 15.366 8.105 10.724 12.728S4.588 19.049 1.468 22.15L1 22.685M6 3H20.627C20.55 5.8 20.5 9.2 20.627 12.116L20.627 17.578"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <span className="lets-talk-cta__label">let’s<br />talk</span>
    </a>
  )
}
