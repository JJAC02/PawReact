import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { clearSession, request } from '../utils/api'

export function useResource(path, authenticated = false, revision = 0) {
  const [result, setResult] = useState({})
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    request(path, { authenticated, signal: controller.signal }).then(
      (data) => {
        if (!controller.signal.aborted) setResult({ path, revision, data })
      },
      (error) => {
        if (controller.signal.aborted) return
        if (authenticated && [401, 403].includes(error.status)) {
          clearSession()
          navigate(pathname.startsWith('/admin') ? '/admin' : '/login.html', { replace: true })
        }
        setResult({ path, revision, error })
      },
    )
    return () => controller.abort()
  }, [path, authenticated, revision, pathname, navigate])

  if (!path) return {}
  return result.path === path && result.revision === revision ? result : { loading: true }
}
