import { useEffect } from 'react'

// The existing sticky header is in the document flow.
export function useHeaderHeight(page, property) {
  useEffect(() => {
    const header = document.querySelector('.site-header')
    if (!header || !page.current) return

    const update = () => page.current?.style.setProperty(property, `${header.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [page, property])
}
