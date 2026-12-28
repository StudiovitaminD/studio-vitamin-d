import { useRef, useState } from 'react'
import { useHeaderHeight } from '../../hooks/useHeaderHeight.js'
import pattern from './not-found-pattern.svg'
import './not-found.css'

const illustrationVideo = '/gif/contact.webm'

export function NotFoundPage() {
  const page = useRef(null)
  const [videoReady, setVideoReady] = useState(false)

  useHeaderHeight(page, '--not-found-header-height')

  return (
    <section
      className="not-found-page"
      ref={page}
      aria-labelledby="not-found-title"
    >
      <div className="not-found-page__copy">
        <h1 id="not-found-title">
          This page is low
          <br className="not-found-page__break" /> on{' '}
          <span>vitamin d</span>
        </h1>

        <p className="not-found-page__description">
          The page you’re looking for may have moved or no longer
          exists. Let’s get you back to something meaningful.
        </p>

        <nav
          className="not-found-page__links"
          aria-label="Find another page"
        >
          <a
            href="/case-study"
            className="not-found-page__link not-found-page__link--work"
          >
            explore our work
          </a>

          <a
            href="/"
            className="not-found-page__link not-found-page__link--home"
          >
            back to home
          </a>
        </nav>
      </div>

    <div
  className="not-found-page__graphic"
  role="img"
  aria-label="404"
>
  <span aria-hidden="true">4</span>

  <div className="not-found-page__zero">
    <video
      className="not-found-page__video"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onError={(event) => {
        console.error('404 video failed to load:', event.currentTarget.error)
      }}
    >
      <source src="/gif/contact.webm" type="video/webm" />
    </video>
  </div>

  <span aria-hidden="true">4</span>
</div>

      <img
        className="not-found-page__pattern"
        src={pattern}
        alt=""
        aria-hidden="true"
      />
    </section>
  )
}