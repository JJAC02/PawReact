import { useRef } from 'react'

export function useFormAction(action) {
  const pending = useRef(false)
  return async event => {
    event.preventDefault()
    if (pending.current) return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    pending.current = true
    try {
      await action(fields)
    } catch (error) {
      window.alert(error.message || 'Unable to connect to the server.')
    } finally {
      pending.current = false
    }
  }
}

