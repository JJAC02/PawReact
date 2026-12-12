import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const localStyles = import.meta.glob('../styles/**/*.css', {
  eager: true,
  query: '?inline',
  import: 'default',
})

export default function PageDocument({ title, stylesheets, bodyAttributes, children }) {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const attributes = Object.entries(bodyAttributes ?? {})
    for (const [name, value] of attributes) document.body.setAttribute(name, value)
    return () => {
      for (const [name] of attributes) document.body.removeAttribute(name)
    }
  }, [bodyAttributes])

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    if (
      !['/login.html', '/registration.html', '/admin/admin-login.html', '/admin'].includes(pathname)
    ) {
      sessionStorage.setItem('lastPage', pathname + window.location.search)
    }
  }, [pathname])

  return (
    <>
      <title>{title}</title>
      {stylesheets.map((sheet) =>
        localStyles[sheet] ? (
          <style key={sheet}>{localStyles[sheet]}</style>
        ) : (
          <link key={sheet} rel="stylesheet" href={sheet} />
        ),
      )}
      {children}
    </>
  )
}
