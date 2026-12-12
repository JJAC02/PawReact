import { useNavigate } from 'react-router-dom'
import { request } from '../utils/api'
import { useFormAction } from './useFormAction'

export function useAddPet() {
  const navigate = useNavigate()
  const onSubmit = useFormAction(
    async ({ pet_name, species, breed, gender, birth_date, weight, size }) => {
      await request('/api/pets', {
        method: 'POST',
        authenticated: true,
        body: {
          pet_name,
          species,
          breed,
          gender,
          birth_date: birth_date || null,
          weight: weight || null,
          size: size || null,
        },
      })
      window.alert('Pet added!')
      navigate('/customer/dashboard-dev.html')
    },
  )
  return { petForm: { onSubmit } }
}
