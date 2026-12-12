import { useNavigate } from 'react-router-dom'
import { request } from '../utils/api'
import { useFormAction } from './useFormAction'

export function useAuthForm(page) {
  const navigate = useNavigate()
  const admin = page === 'admin-login'
  const register = page === 'registration'
  const formId = admin ? 'adminLoginForm' : register ? 'registerForm' : 'loginForm'
  const onSubmit = useFormAction(async (fields) => {
    const { confirm_password, ...credentials } = fields
    if (register && credentials.password !== confirm_password)
      throw new Error('Passwords do not match')
    const data = await request(register ? '/api/auth/register' : '/api/auth/login', {
      method: 'POST',
      body: credentials,
    })
    if (admin && data.user?.role !== 'Admin') throw new Error('This account is not an admin.')
    if (!register) localStorage.setItem('token', data.token)
    if (register) window.alert('Registration successful')
    if (!register && !admin) window.alert('Login successful')
    navigate(
      register
        ? '/login.html'
        : admin
          ? '/admin/admin-dashboard.html'
          : '/customer/dashboard-dev.html',
    )
  })

  return {
    [formId]: { onSubmit },
    backBtn: {
      onClick: (event) => {
        event.preventDefault()
        const previous = sessionStorage.getItem('lastPage')
        navigate(previous?.startsWith('/') && !previous.startsWith('//') ? previous : '/')
      },
    },
  }
}
