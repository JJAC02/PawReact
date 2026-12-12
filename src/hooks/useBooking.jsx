import { SelectionList } from '../components/SelectionList'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { request } from '../utils/api'
import { useResource } from './useResource'
import { useFormAction } from './useFormAction'
import { localDate } from './usePreviewBooking'

function getSlotMessage(slots, duration, date) {
  if (slots.error?.message) return slots.error.message
  if (slots.loading) return 'Loading available slots...'
  if (!duration) return 'Select a package or service first.'
  if (!date) return 'Select a date to see available slots.'
  return 'No available slots.'
}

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
  const packageItems = (packages.data ?? []).map((item) => ({
    key: 'p' + item.package_id,
    label: item.package_name,
    price: item.package_price,
    duration: item.package_duration_minutes,
  }))
  const serviceItems = (services.data ?? []).map((item) => ({
    key: 's' + item.service_id,
    label: item.service_name,
    price: item.price,
    duration: item.duration_minutes,
    category: item.category,
  }))
  const chosen = [...packageItems, ...serviceItems].filter((item) => selected.includes(item.key))
  const duration = chosen.reduce((total, item) => total + Number(item.duration), 0)
  const total = chosen.reduce((sum, item) => sum + Number(item.price), 0)
  const slots = useResource(
    date && duration
      ? '/api/appointments/available-slots?' + new URLSearchParams({ date, duration })
      : null,
    true,
  )
  const toggle = (key) => {
    setSelected((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    )
    setSlot(null)
  }
  const onSubmit = useFormAction(async ({ notes }) => {
    if (!pet.data) throw new Error('Choose a pet from your dashboard.')
    if (!chosen.length) throw new Error('Please select at least one package or service.')
    if (!slots.data?.some((item) => item.start_datetime === slot))
      throw new Error('Please select an available time slot.')
    const ids = (prefix) =>
      chosen.filter((item) => item.key.startsWith(prefix)).map((item) => Number(item.key.slice(1)))
    await request('/api/appointments', {
      method: 'POST',
      authenticated: true,
      body: {
        pet_id: Number(petId),
        start_datetime: slot,
        notes,
        staff_id: null,
        service_ids: ids('s'),
        package_ids: ids('p'),
      },
    })
    window.alert('Appointment booked successfully!')
    navigate('/customer/dashboard-dev.html')
  })
  return {
    form: { onSubmit },
    ownerName: owner.data && `${owner.data.first_name} ${owner.data.last_name}`,
    ownerEmail: owner.data?.email,
    ownerPhone: owner.data?.phone_number,
    petName:
      pet.data?.pet_name ?? (!petId ? 'Choose a pet from your dashboard' : pet.error?.message),
    petSpecies: pet.data?.species,
    petBreed: pet.data?.breed,
    petSize: pet.data?.size,
    packageSearch: {
      value: packageSearch,
      onChange: (event) => setPackageSearch(event.target.value),
    },
    serviceSearch: {
      value: serviceSearch,
      onChange: (event) => setServiceSearch(event.target.value),
    },
    packageList:
      packages.error ? (
        packages.error.message
      ) : (
        <SelectionList
          items={packageItems}
          search={packageSearch}
          selected={selected}
          toggle={toggle}
        />
      ),
    serviceList:
      services.error ? (
        services.error.message
      ) : (
        <SelectionList
          items={serviceItems}
          search={serviceSearch}
          selected={selected}
          toggle={toggle}
        />
      ),
    duration: duration + ' mins',
    totalPrice: total,
    appointment_date: {
      min: localDate(),
      disabled: !duration,
      value: date,
      onChange: (event) => {
        setDate(event.target.value)
        setSlot(null)
      },
    },
    slotContainer:
      slots.data?.length ? (
        slots.data.map((item) => (
          <button
            type="button"
            key={item.start_datetime}
            className={`slot-btn${slot === item.start_datetime ? ' selected' : ''}`}
            aria-pressed={slot === item.start_datetime}
            onClick={() => setSlot(item.start_datetime)}
          >
            {item.time}
          </button>
        ))
      ) : (
        <p>{getSlotMessage(slots, duration, date)}</p>
      ),
  }
}
