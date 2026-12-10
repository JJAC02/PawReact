import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAdminCalendar } from '../hooks/useAdminReports.jsx'

const stylesheets = [
  '../styles/styles.css',
  '../styles/admin/admin-calendar.css',
  '../styles/navbar.css',
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
]

export default function AdminCalendar() {
  const bindings = useAdminCalendar()
  return (
    <PageDocument title="Pawlendar | Calendar" stylesheets={stylesheets}>
      <div id="app" {...bindings["app"]}>
        <header className="navbar">
          <Link to="/admin/admin-dashboard.html" className="brand brand-dark">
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
          <AdminNavigation />
          <div className="nav-auth">
            <a href="#" id="logoutBtn" className="btn-ghost-small" {...bindings["logoutBtn"]}>{bindings["logoutBtn"]?.children ?? "Logout"}</a>
          </div>
        </header>
        <section className="appointments-hero paws-bg">
          <div className="appointments-hero-content">
            <h1>
              Grooming Calendar
            </h1>
            <p>
              View and monitor scheduled appointments across the grooming shop.
            </p>
          </div>
        </section>
        <section className="calendar-container">
          <h2>
            Appointment Schedule
          </h2>
          <div id="calendar" {...bindings["calendar"]} />
          <div id="appointmentModal" className="modal" {...bindings["appointmentModal"]}>
            <div className="modal-card">
              <button type="button" aria-label="Close appointment details" id="closeModal" {...bindings["closeModal"]}>{bindings["closeModal"]?.children ?? "×"}</button>
              <h2>
                Appointment Details
              </h2>
              <div className="detail">
                <strong>
                  Pet
                </strong>
                <p id="modalPet" {...bindings["modalPet"]} />
              </div>
              <div className="detail">
                <strong>
                  Owner
                </strong>
                <p id="modalOwner" {...bindings["modalOwner"]} />
              </div>
              <div className="detail">
                <strong>
                  Groomer
                </strong>
                <p id="modalGroomer" {...bindings["modalGroomer"]} />
              </div>
              <div className="detail">
                <strong>
                  Status
                </strong>
                <p id="modalStatus" {...bindings["modalStatus"]} />
              </div>
              <button id="manageBtn" className="main-btn" {...bindings["manageBtn"]}>{bindings["manageBtn"]?.children ?? "Manage Appointment"}</button>
            </div>
          </div>
        </section>
      </div>
    </PageDocument>
  )
}
