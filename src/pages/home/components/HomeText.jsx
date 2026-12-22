// Semantic typography props, using the existing homepage text tokens.
export function HomeText({
  as: Tag = 'p', size, weight, leading, tracking, align, color,
  family = 'var(--home-font-family)', className = '', style, children, ...props
}) {
  return (
    <Tag
      {...props}
      className={['framer-text', className].filter(Boolean).join(' ')}
      style={{
        '--framer-font-family': family,
        '--framer-font-size': size,
        '--framer-font-weight': weight,
        '--framer-line-height': leading,
        '--framer-letter-spacing': tracking,
        '--framer-text-alignment': align,
        '--framer-text-color': color,
        ...style,
      }}
    >
      {children}
    </Tag>
  )
}
