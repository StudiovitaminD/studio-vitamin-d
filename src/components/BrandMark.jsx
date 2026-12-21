import navbarLogo from '../../Assets/navbar_logo.svg'
import logoIcon from '../../Assets/logo icon.avif'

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
      <img className="brand-mark__icon" src={logoIcon} alt="" />
    </a>
  )
}
