import { useEffect, useState } from 'react'
import { request } from '../utils/api'
import { useResource } from './useResource'
import AppointmentCard from '../components/AppointmentCard'

const money = (value) => '₱' + Number(value).toFixed(2)
const groomer = (item) =>
  [item.staff_first_name, item.staff_last_name].filter(Boolean).join(' ') || 'Not assigned'
const text = (children) => ({ children })

export function useCustomerAppointments() {
  const [now] = useState(Date.now)
  const [revision, refresh] = useState(0)
  const [filters, setFilters] = useState({
    appointmentSearch: '',
    timeFilter: 'upcoming',
    statusFilter: 'all',
  })
  const [id, setId] = useState(null)
  const list = useResource('/api/appointments', true, revision)
  const details = useResource(id ? '/api/appointments/' + id : null, true)
  const item = details.data
  useEffect(() => {
    if (!id) return
    const close = (event) => {
      if (event.key === 'Escape') setId(null)
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [id])

  async function cancel(key) {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return
    try {
      const data = await request('/api/appointments/' + key, {
        method: 'PATCH',
        authenticated: true,
      })
      window.alert(data.message)
      refresh((current) => current + 1)
    } catch (error) {
      window.alert(error.message)
    }
  }
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)
  const boundary = (days) => {
    const date = new Date(today)
    date.setDate(date.getDate() + days)
    return date
  }
  const dateMatches = {
    today: (date) => date >= today && date < boundary(1),
    tomorrow: (date) => date >= boundary(1) && date < boundary(2),
    week: (date) => date >= today && date <= boundary(7),
    upcoming: (date) => date >= now,
    past: (date) => date < now,
  }
  const appointments = list.data?.filter((entry) => {
    const matches = dateMatches[filters.timeFilter]
    return (
      (!matches || matches(new Date(entry.start_datetime))) &&
      (filters.statusFilter === 'all' || filters.statusFilter === entry.status) &&
      (entry.pet_name + ' ' + groomer(entry))
        .toLowerCase()
        .includes(filters.appointmentSearch.toLowerCase())
    )
  })
  const detailsList = (entries, type) =>
    entries?.length ? (
      entries.map((entry) => (
        <li key={entry[type + '_id'] ?? entry[type + '_name']}>{entry[type + '_name']}</li>
      ))
    ) : (
      <li>None</li>
    )
  return {
    ...Object.fromEntries(
      Object.keys(filters).map((key) => [
        key,
        {
          value: filters[key],
          defaultValue: undefined,
          onChange: (event) => setFilters({ ...filters, [key]: event.target.value }),
        },
      ]),
    ),
    appointmentsGrid: text(
      appointments?.length ? (
        appointments.map((entry) => (
          <AppointmentCard
            key={entry.appointment_id}
            item={entry}
            now={now}
            view={() => setId(entry.appointment_id)}
            cancel={() => cancel(entry.appointment_id)}
          />
        ))
      ) : (
        <div className="appointment-card">
          <p>
            {list.error?.message ||
              (list.loading ? 'Loading appointments...' : 'No appointments found.')}
          </p>
        </div>
      ),
    ),
    appointmentModal: {
      className: id ? 'modal show' : 'modal',
      role: 'dialog',
      'aria-label': 'Appointment details',
      'aria-modal': id ? true : undefined,
      onClick: (event) => {
        if (event.target === event.currentTarget) setId(null)
      },
    },
    closeModal: { onClick: () => setId(null), 'aria-label': 'Close appointment details' },
    modalStatus: text(
      details.error?.message || item?.status || (details.loading ? 'Loading...' : ''),
    ),
    modalDate: text(item && new Date(item.start_datetime).toLocaleString()),
    modalPet: text(item?.pet_name),
    modalGroomer: text(item?.groomer),
    modalPayment: text(item?.payment_status),
    modalTotal: text(item && money(item.total_price)),
    modalNotes: text(item?.notes || 'None'),
    modalPackages: text(detailsList(item?.packages, 'package')),
    modalServices: text(detailsList(item?.services, 'service')),
  }
}
