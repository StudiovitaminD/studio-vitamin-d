import './lets-talk-cta.css'

export function LetsTalkCTA({ variant = 'hero', size = 'large', href = '/contact', className = '' }) {
  return (
    <a
      className={`lets-talk-cta lets-talk-cta--${variant} lets-talk-cta--${size} ${className}`.trim()}
      href={href}
      aria-label="Let’s talk"
    >
      {variant === 'events' ? (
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
