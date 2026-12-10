import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useBookingSummary } from '../hooks/usePreviewBooking.js'

const stylesheets = [
  '../styles/styles.css',
  '../styles/customer/booking-summary.css',
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/navbar.css',
]

export default function BookingSummary() {
  const bindings = useBookingSummary()
  return (
    <PageDocument title="Pawlendar | Booking Summary" stylesheets={stylesheets} bodyAttributes={{"class": "booking-summary-background"}}>
      <header className="navbar">
        <Link to="/index.html" className="brand brand-dark">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <ellipse cx="15" cy="18" rx="6.5" ry="5.5" fill="var(--clay)" />
            <circle cx="8.5" cy="9.5" r="3" fill="var(--clay)" />
            <circle cx="15" cy="6.5" r="3" fill="var(--clay)" />
            <circle cx="21.5" cy="9.5" r="3" fill="var(--clay)" />
          </svg>
          <span>
            Pawlendar
          </span>
        </Link>
        <nav className="nav-list">
          <Link to="/index.html">
            Home
          </Link>
          <Link to="/about.html" className="active">
            About
          </Link>
          <Link to="/service.html">
            Services
          </Link>
          <Link to="/staff-info.html">
            Staff
          </Link>
          <Link to="/appointment.html">
            Appointments
          </Link>
        </nav>
        <div className="nav-auth">
          <Link to="/login.html" className="btn-ghost-small">
            Login
          </Link>
          <Link to="/registration.html" className="btn-gold">
            Sign Up
          </Link>
        </div>
      </header>
      <main className="page-wrap booking-summary-page paws-bg">
        <section className="summary-hero">
          <div className="summary-hero-content">
            <h1>
              Booking Summary
            </h1>
            <p>
              Review your appointment details before confirming. The total amount will be calculated based on the service selected.
            </p>
          </div>
        </section>
        <section className="summary-card-section">
          <div className="summary-card">
            <div className="summary-header">
              <div>
                <h2>
                  Appointment Details
                </h2>
                <p id="summaryDate" {...bindings["summaryDate"]}>{bindings["summaryDate"]?.children ?? "Date:"}</p>
                <p id="summaryTime" {...bindings["summaryTime"]}>{bindings["summaryTime"]?.children ?? "Time:"}</p>
              </div>
              <div className="summary-status">
                Ready to Confirm
              </div>
            </div>
            <div className="summary-body">
              <div className="summary-item">
                <span>
                  Customer
                </span>
                <strong id="summaryName" {...bindings["summaryName"]} />
              </div>
              <div className="summary-item">
                <span>
                  Email
                </span>
                <strong id="summaryEmail" {...bindings["summaryEmail"]} />
              </div>
              <div className="summary-item">
                <span>
                  Pet Name
                </span>
                <strong id="summaryPet" {...bindings["summaryPet"]} />
              </div>
              <div className="summary-item">
                <span>
                  Service
                </span>
                <strong id="summaryService" {...bindings["summaryService"]} />
              </div>
              <div className="summary-item">
                <span>
                  Notes
                </span>
                <strong id="summaryNotes" {...bindings["summaryNotes"]} />
              </div>
            </div>
            <div className="summary-total">
              <div>
                <h3>
                  Total
                </h3>
                <p>
                  Service price in pesos
                </p>
              </div>
              <div className="total-price" id="summaryPrice" {...bindings["summaryPrice"]}>{bindings["summaryPrice"]?.children ?? "₱0"}</div>
            </div>
            <button id="confirmBookingBtn" className="main-btn" {...bindings["confirmBookingBtn"]}>{bindings["confirmBookingBtn"]?.children ?? "Confirm Appointment"}</button>
          </div>
        </section>
      </main>
    </PageDocument>
  )
}
