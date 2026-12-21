import navbarLogo from '../../Assets/navbar_logo.svg'

export function BrandMark({ compact = false }) {
  if (!compact) {
    return (
      <a className="brand-mark" href="/" aria-label="Studio Vitamin-D home">
        <img
          className="brand-mark__logo"
          src={navbarLogo}
          alt="Studio Vitamin-D"
        />
      </a>
    )
  }

  return (
    <a className="brand-mark" href="/" aria-label="Studio Vitamin-D home">
      <span className="brand-mark__symbol" aria-hidden="true">
        <span>v</span>
        <span>d</span>
      </span>
    </a>
  )
}
