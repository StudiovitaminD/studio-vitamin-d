export function BrandMark({ compact = false }) {
  return (
    <a className="brand-mark" href="/" aria-label="Studio Vitamin-D home">
      <span className="brand-mark__symbol" aria-hidden="true">
        <span>v</span>
        <span>d</span>
      </span>
      {!compact && <span className="brand-mark__name">studio vitamin-d</span>}
    </a>
  )
}
