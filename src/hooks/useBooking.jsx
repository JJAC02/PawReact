import { SelectionList } from '../components/SelectionList'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { request } from '../utils/api'
import { useResource } from './useResource'
import { useFormAction } from './useFormAction'
import { localDate } from './usePreviewBooking'

export function useBooking() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const petId = params.get('pet_id')
  const [selected, setSelected] = useState([])
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState(null)
  const [packageSearch, setPackageSearch] = useState('')
  const [serviceSearch, setServiceSearch] = useState('')
  const owner = useResource('/api/users/me', true)
  const pet = useResource(petId ? '/api/pets/' + encodeURIComponent(petId) : null, true)
  const packages = useResource('/api/packages')
  const services = useResource('/api/services')
  const packageItems = (packages.data ?? []).map(item => ({ key: 'p' + item.package_id, label: item.package_name, price: item.package_price, duration: item.package_duration_minutes }))
  const serviceItems = (services.data ?? []).map(item => ({ key: 's' + item.service_id, label: item.service_name, price: item.price, duration: item.duration_minutes, category: item.category }))
  const chosen = [...packageItems, ...serviceItems].filter(item => selected.includes(item.key))
  const duration = chosen.reduce((total, item) => total + Number(item.duration), 0)
  const total = chosen.reduce((sum, item) => sum + Number(item.price), 0)
  const slots = useResource(date && duration ? '/api/appointments/available-slots?' + new URLSearchParams({ date, duration }) : null, true)
  const toggle = key => {
    setSelected(current => current.includes(key) ? current.filter(item => item !== key) : [...current, key])
    setSlot(null)
  }
  const onSubmit = useFormAction(async ({ notes }) => {
    if (!pet.data) throw new Error('Choose a pet from your dashboard.')
    if (!chosen.length) throw new Error('Please select at least one package or service.')
    if (!slots.data?.some(item => item.start_datetime === slot)) throw new Error('Please select an available time slot.')
    const ids = prefix => chosen.filter(item => item.key.startsWith(prefix)).map(item => Number(item.key.slice(1)))
    await request('/api/appointments', { method: 'POST', authenticated: true, body: {
      pet_id: Number(petId), start_datetime: slot, notes, staff_id: null, service_ids: ids('s'), package_ids: ids('p'),
    } })
    window.alert('Appointment booked successfully!')
    navigate('/customer/dashboard-dev.html')
  })
  const text = children => ({ children })
  return {
    form: { onSubmit },
    ownerName: text(owner.data && `${owner.data.first_name} ${owner.data.last_name}`),
    ownerEmail: text(owner.data?.email),
    ownerPhone: text(owner.data?.phone_number),
    petName: text(pet.data?.pet_name ?? (!petId ? 'Choose a pet from your dashboard' : pet.error?.message)),
    petSpecies: text(pet.data?.species),
    petBreed: text(pet.data?.breed),
    petSize: text(pet.data?.size),
    packageSearch: { value: packageSearch, onChange: event => setPackageSearch(event.target.value) },
    serviceSearch: { value: serviceSearch, onChange: event => setServiceSearch(event.target.value) },
    packageList: text(packages.error ? packages.error.message : <SelectionList items={packageItems} search={packageSearch} selected={selected} toggle={toggle} />),
    serviceList: text(services.error ? services.error.message : <SelectionList items={serviceItems} search={serviceSearch} selected={selected} toggle={toggle} />),
    duration: text(duration + ' mins'),
    totalPrice: text(total),
    appointment_date: { min: localDate(), disabled: !duration, value: date, onChange: event => { setDate(event.target.value); setSlot(null) } },
    slotContainer: text(slots.data?.length ? slots.data.map(item => (
      <button type="button" key={item.start_datetime} className={`slot-btn${slot === item.start_datetime ? ' selected' : ''}`} aria-pressed={slot === item.start_datetime} onClick={() => setSlot(item.start_datetime)}>{item.time}</button>
    )) : <p>{slots.error?.message || (slots.loading ? 'Loading available slots...' : !duration ? 'Select a package or service first.' : !date ? 'Select a date to see available slots.' : 'No available slots.')}</p>),
  }
}

