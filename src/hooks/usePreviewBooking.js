import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const fullDates = ['2026-06-10', '2026-06-14', '2026-06-25']
const prices = {
  'Bath & Brush Essential': 450,
  Haircut: 650,
  'Full Grooming': 950,
  'Nail Trim': 250,
}
export const localDate = () => new Date().toLocaleDateString('sv-SE')
const formatted = (date, weekday) =>
  date
    ? new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
        weekday,
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Not set'
const text = (children) => ({ children })

export function useDateBooking() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [time, setTime] = useState('08:00')
  const date = params.get('date') || localDate()
  const disabled = fullDates.includes(date)
  const updateTime = (event) => setTime(event.target.value)
  return {
    selectedDate: text(formatted(date, 'long')),
    fullNotice: { className: disabled ? 'full-notice' : 'full-notice hidden' },
    timeSlot: { value: time, onChange: updateTime, disabled },
    serviceTime: { value: time, defaultValue: undefined, onChange: updateTime, disabled },
    ...Object.fromEntries(
      [
        'customerName',
        'serviceType',
        'petName',
        'emailAddress',
        'serviceNotes',
        'confirmBooking',
      ].map((id) => [id, { disabled }]),
    ),
    bookingForm: {
      onSubmit: (event) => {
        event.preventDefault()
        if (disabled) return
        const fields = new FormData(event.currentTarget)
        const search = new URLSearchParams({
          date,
          name: fields.get('customerName'),
          service: fields.get('serviceType'),
          pet: fields.get('petName'),
          email: fields.get('emailAddress'),
          time,
          notes: fields.get('serviceNotes') || '',
        })
        navigate('/customer/booking-summary.html?' + search)
      },
    },
  }
}

export function useBookingSummary() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const service = params.get('service')
  return {
    summaryName: text(params.get('name') || 'N/A'),
    summaryEmail: text(params.get('email') || 'N/A'),
    summaryPet: text(params.get('pet') || 'N/A'),
    summaryService: text(service || 'N/A'),
    summaryNotes: text(params.get('notes') || 'None'),
    summaryDate: text('Date: ' + formatted(params.get('date'))),
    summaryTime: text('Time: ' + (params.get('time') || 'N/A')),
    summaryPrice: text('₱' + (prices[service] || 0)),
    confirmBookingBtn: {
      onClick: () => {
        window.alert('Appointment confirmed! Thank you for booking with Pawlendar.')
        navigate('/customer/appointments-menu.html')
      },
    },
  }
}
