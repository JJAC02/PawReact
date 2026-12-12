import { useNavigate } from 'react-router-dom'
import { clearSession } from '../utils/api'

export function useAdminSession() {
  const navigate = useNavigate()
  return {
    app: { style: { display: 'block' } },
    logoutBtn: {
      onClick: (event) => {
        event.preventDefault()
        if (!window.confirm('Are you sure you want to log out?')) return
        clearSession()
        navigate('/admin', { replace: true })
      },
    },
  }
}
