import { statusClass } from '../utils/appointmentStatus'
import { Link } from 'react-router-dom'
import avatar from '../assets/migrated/customer/images/default-profile.svg'
import { useResource } from '../hooks/useResource'

export function Pets() {
  const { data, error, loading } = useResource('/api/pets', true)
  return (
    <div className="pet-list">
      {loading && <p role="status">Loading pets...</p>}
      {error && <p role="alert">{error.message}</p>}
      {data?.map((pet) => (
        <Link
          className="pet-card"
          key={pet.pet_id}
          to={`/customer/booking.html?pet_id=${pet.pet_id}`}
        >
          <img src={pet.photo_url || avatar} alt="" />
          <h4>{pet.pet_name}</h4>
          <p>{pet.species}</p>
          <small>{pet.breed}</small>
        </Link>
      ))}
    </div>
  )
}

export function UpcomingAppointments() {
  const { data, error, loading } = useResource('/api/appointments', true)
  const upcoming = data?.filter(
    (item) =>
      new Date(item.start_datetime) >= new Date() &&
      !['Completed', 'Cancelled', 'No Show'].includes(item.status),
  )
  return (
    <div className="appointments-grid">
      {loading && <p role="status">Loading appointments...</p>}
      {error && <p role="alert">{error.message}</p>}
      {upcoming?.length === 0 && (
        <div className="appointment-card">
          <p>No upcoming appointments.</p>
        </div>
      )}
      {upcoming?.map((item) => (
        <div className="appointment-card" key={item.appointment_id}>
          <strong>{new Date(item.start_datetime).toLocaleDateString()}</strong>
          <p>{item.pet_name || 'Pet'}</p>
          <small>{item.service_name}</small>
          <span className={`status ${statusClass[item.status] || ''}`}>{item.status}</span>
        </div>
      ))}
    </div>
  )
}
