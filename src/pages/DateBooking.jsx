import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useDateBooking } from '../hooks/usePreviewBooking.js'

const stylesheets = [
  '../styles/styles.css',
  '../styles/customer/date-booking.css',
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/navbar.css',
]

export default function DateBooking() {
  const bindings = useDateBooking()
  return (
    <PageDocument title="Pawlendar | Select Appointment Time" stylesheets={stylesheets} bodyAttributes={{"class": "booking-time-page"}}>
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
      <main className="page-wrap booking-page paws-bg">
        <section className="booking-hero">
          <div className="booking-hero-content">
            <h1>
              Choose your appointment time
            </h1>
            <p>
              Pick a time slot for the date you selected. Fill in your details and proceed to confirm your booking.
            </p>
          </div>
        </section>
        <section className="booking-form-section">
          <div className="booking-card">
            <article className="booking-details">
              <h2>
                Selected Date
              </h2>
              <p id="selectedDate" className="highlight-text" {...bindings["selectedDate"]}>{bindings["selectedDate"]?.children ?? "Loading..."}</p>
              <div id="fullNotice" className="full-notice hidden" {...bindings["fullNotice"]}>{bindings["fullNotice"]?.children ?? "This date has reached the maximum appointment limit of 10. Please choose another available date."}</div>
              <div className="available-hours">
                <h3>
                  Available hours
                </h3>
                <p>
                  Select one of the available booking times below.
                </p>
                <select id="timeSlot" name="timeSlot" {...bindings["timeSlot"]}>
                  <option value="08:00">
                    08:00 AM
                  </option>
                  <option value="09:00">
                    09:00 AM
                  </option>
                  <option value="10:00">
                    10:00 AM
                  </option>
                  <option value="11:00">
                    11:00 AM
                  </option>
                  <option value="13:00">
                    01:00 PM
                  </option>
                  <option value="14:00">
                    02:00 PM
                  </option>
                  <option value="15:00">
                    03:00 PM
                  </option>
                  <option value="16:00">
                    04:00 PM
                  </option>
                </select>
              </div>
            </article>
            <article className="booking-form">
              <h2>
                Confirm Booking Information
              </h2>
              <form id="bookingForm" {...bindings["bookingForm"]}>
                <div className="input-group">
                  <label htmlFor="customerName">
                    Customer Name
                  </label>
                  <input id="customerName" name="customerName" type="text" placeholder="Enter your full name" required {...bindings["customerName"]} />
                </div>
                <div className="input-group">
                  <label htmlFor="serviceType">
                    Service
                  </label>
                  <select id="serviceType" name="serviceType" required {...bindings["serviceType"]}>
                    <option value="">
                      Select Service
                    </option>
                    <option value="Bath & Brush Essential">
                      {"Bath & Brush Essential"}
                    </option>
                    <option value="Haircut">
                      Haircut
                    </option>
                    <option value="Full Grooming">
                      Full Grooming
                    </option>
                    <option value="Nail Trim">
                      Nail Trim
                    </option>
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="petName">
                    Pet Name
                  </label>
                  <input id="petName" name="petName" type="text" placeholder="Enter your pet's name" required {...bindings["petName"]} />
                </div>
                <div className="input-group">
                  <label htmlFor="emailAddress">
                    Email
                  </label>
                  <input id="emailAddress" name="emailAddress" type="email" placeholder="Enter your email" required {...bindings["emailAddress"]} />
                </div>
                <div className="input-group">
                  <label htmlFor="serviceTime">
                    Appointment Time
                  </label>
                  <input id="serviceTime" name="serviceTime" type="time" defaultValue="08:00" required {...bindings["serviceTime"]} />
                </div>
                <div className="input-group full-width">
                  <label htmlFor="serviceNotes">
                    Special requests
                  </label>
                  <textarea id="serviceNotes" name="serviceNotes" placeholder="Add any details for your groomer" {...bindings["serviceNotes"]} />
                </div>
                <button className="main-btn" id="confirmBooking" type="submit" {...bindings["confirmBooking"]}>{bindings["confirmBooking"]?.children ?? "Continue to Summary"}</button>
              </form>
            </article>
          </div>
        </section>
      </main>
    </PageDocument>
  )
}
