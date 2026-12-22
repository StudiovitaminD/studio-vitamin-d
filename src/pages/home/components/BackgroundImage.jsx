// Preserves the positioned media frame used by the existing homepage layout.
const frameStyle = {
  position: 'absolute',
  inset: 0,
  borderRadius: 'inherit',
  cornerShape: 'inherit',
}

const imageStyle = {
  display: 'block',
  width: '100%',
  height: '100%',
  borderRadius: 'inherit',
  cornerShape: 'inherit',
  objectPosition: 'center',
  objectFit: 'cover',
}

export function BackgroundImage({ fit = 'cover', style, alt = '', decoding = 'async', ...image }) {
  return (
    <div style={frameStyle} data-framer-background-image-wrapper="true">
      <img {...image} alt={alt} decoding={decoding} style={{ ...imageStyle, objectFit: fit, ...style }} />
    </div>
  )
}
