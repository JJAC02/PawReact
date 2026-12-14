import { statusClass } from '../utils/appointmentStatus'

const money = (value) => '₱' + Number(value).toFixed(2)
const groomer = (item) =>
  [item.staff_first_name, item.staff_last_name].filter(Boolean).join(' ') || 'Not assigned'

export default function AppointmentCard({ item, view, cancel, now }) {
  const date = new Date(item.start_datetime)
  return (
    <div className="appointment-card">
      <h3>{date.toLocaleDateString()}</h3>
      <p>
        <strong>Time:</strong> {date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
      </p>
      <p>
        <strong>Pet:</strong> {item.pet_name}
      </p>
      <p>
        <strong>Groomer:</strong> {groomer(item)}
      </p>
      <p>
        <strong>Total:</strong> {money(item.total_price)}
      </p>
      <span className={`status ${statusClass[item.status] || ''}`}>{item.status}</span>
      <div className="appointment-actions">
        <button className="primary-btn view-btn" onClick={view}>
          View
        </button>
        {item.status === 'Scheduled' && date - now >= 18_000_000 && (
          <button className="secondary-btn cancel-btn" onClick={cancel}>
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}
