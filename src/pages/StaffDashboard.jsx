import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PublicNavigation } from '../layouts/Navigation'
import PageDocument from '../layouts/PageDocument'
import { localDate } from '../hooks/usePreviewBooking'

const stylesheets = [
  '../styles/navbar.css',
  '../styles/public/index.css',
  '../styles/public/staff-dashboard.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
]
const entries = [
  ['Mia Santos', '2026-06-08', '09:00 AM', 'Bella', 'Full Grooming', 'Pending'],
  ['Kyle Reyes', '2026-06-08', '11:00 AM', 'Milo', 'Bath & Brush Essential', 'Confirmed'],
  ['Anna Cruz', '2026-06-09', '02:00 PM', 'Chico', 'Haircut', 'Pending'],
  ['Jess Castillo', '2026-06-10', '10:00 AM', 'Coco', 'Nail Trim', 'Confirmed'],
  ['Daniel Ortiz', '2026-06-10', '03:00 PM', 'Luna', 'Full Grooming', 'Confirmed'],
]
const summary = [
  ['today', 'Appointments Today'],
  ['week', 'Weekly Appointments'],
  ['month', 'Monthly Appointments'],
]

function OverviewCard({ entry }) {
  const [name, date, time, pet, service, status] = entry
  const query = new URLSearchParams({
    name,
    date,
    time,
    pet,
    service,
    email: name.replace(' ', '.').toLowerCase() + '@mail.com',
    notes: 'Confirmed via dashboard',
  })
  return (
    <div className={`overview-card ${status === 'Confirmed' ? 'confirmed' : ''}`}>
      <div className="overview-left">
        <strong>{name}</strong>
        <span>
          {pet} • {service}
        </span>
      </div>
      <div className="overview-right">
        <span>
          {date} • {time}
        </span>
        <span>Status: {status}</span>
        <Link className="small-btn" to={'/customer/booking-summary.html?' + query}>
          View
        </Link>
      </div>
    </div>
  )
}

export default function StaffDashboard() {
  const [date, setDate] = useState(localDate)
  const [selectedDate, setSelectedDate] = useState(date)
  const filtered = entries.filter((entry) => entry[1] === selectedDate)
  return (
    <PageDocument title="Pawlendar | Staff Dashboard" stylesheets={stylesheets}>
      <PublicNavigation />
      <main className="page-wrap staff-dashboard-page paws-bg">
        <section className="dashboard-hero">
          <div className="dashboard-hero-icon">
            <i className="fa-solid fa-paw" aria-hidden="true" />
          </div>
          <div className="dashboard-hero-content">
            <span className="label">Staff Dashboard</span>
            <h1>Staff Appointment Dashboard</h1>
            <p>
              Track appointments by day, week, and month. Confirm client bookings and see when full
              capacity is reached.
            </p>
          </div>
        </section>
        <section className="dashboard-controls">
          <div className="view-select">
            <label htmlFor="dashboardView">Overview</label>
            <select id="dashboardView">
              <option value="month">Month</option>
              <option value="week">Week</option>
              <option value="day">Day</option>
            </select>
          </div>
          <div className="date-select">
            <label htmlFor="dashboardDate">Date</label>
            <input
              id="dashboardDate"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>
          <button className="main-btn" onClick={() => setSelectedDate(date || localDate())}>
            Refresh
          </button>
        </section>
        <section className="dashboard-summary">
          {summary.map(([icon, label]) => (
            <div className="summary-card small-card" data-icon={icon} key={icon}>
              <div>
                <span>{label}</span>
                <strong>{icon === 'today' ? filtered.length : entries.length}</strong>
              </div>
            </div>
          ))}
        </section>
        <section className="appointments-overview">
          <div className="overview-header">
            <h2>Upcoming Appointments</h2>
            <Link className="main-btn" to="/customer/booking-summary.html">
              Add Appointment
            </Link>
          </div>
          <div className="overview-list">
            {filtered.length ? (
              filtered.map((entry) => <OverviewCard key={entry[0]} entry={entry} />)
            ) : (
              <p className="empty-text">No appointments for this date.</p>
            )}
          </div>
        </section>
        <section className="capacity-notice">
          <h2>Capacity Alerts</h2>
          <div className="capacity-grid">
            <div className="capacity-card full-card">
              <div>
                <strong>Full</strong>
                <p>
                  Dates with 10 confirmed bookings will appear in grey on customer and staff
                  calendars.
                </p>
              </div>
            </div>
            <div className="capacity-card open-card">
              <div>
                <strong>Open</strong>
                <p>Open slots show available dates for new customer bookings.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageDocument>
  )
}
