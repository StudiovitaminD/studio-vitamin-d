import navbarLogo from '../../Assets/navbar_logo.svg'
const logoIcon = '/assets/Ngz6eM5hh9jT9fItALuCE9rfAGg-272b09b0.png'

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
