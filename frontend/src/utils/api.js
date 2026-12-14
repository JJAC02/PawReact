const apiOrigin = (import.meta.env.VITE_API_ORIGIN || '').replace(/\/$/, '')

export function clearSession() {
  for (const key of ['token', 'owner', 'admin']) localStorage.removeItem(key)
}

export async function request(path, { method = 'GET', body, signal, authenticated = false } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (authenticated) headers.Authorization = `Bearer ${localStorage.getItem('token') || ''}`

  const response = await fetch(apiOrigin + path, {
    method,
    headers,
    signal,
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || data === null) {
    const error = new Error(data?.message || 'Unable to complete the request.')
    error.status = response.status
    throw error
  }
  return data
}
