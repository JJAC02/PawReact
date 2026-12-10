import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAdminAppointments } from '../hooks/useAdminTables.jsx'

const stylesheets = [
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/admin/admin-appointment.css',
  '../styles/navbar.css',
]

export default function AdminAppointment() {
  const bindings = useAdminAppointments()
  return (
    <PageDocument title="Pawlendar | Appointment Management" stylesheets={stylesheets}>
      <div id="app" style={{"display": "none"}} {...bindings["app"]}>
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
              Appointment Management
            </h1>
            <p>
               Manage grooming appointments and update their progress from check-in until completion. 
            </p>
          </div>
        </section>
        <section className="appointments-dashboard">
          <h2>
            Appointment List
          </h2>
          <div className="appointment-filters">
            <input type="text" id="searchInput" placeholder="Search pet or owner..." name="searchInput" {...bindings["searchInput"]} />
            <select id="statusFilter" name="statusFilter" {...bindings["statusFilter"]}>
              <option value="all">
                All Status
              </option>
              <option>
                Scheduled
              </option>
              <option>
                Checked In
              </option>
              <option>
                In Progress
              </option>
              <option>
                Ready for Pickup
              </option>
              <option>
                Completed
              </option>
              <option>
                Cancelled
              </option>
            </select>
            <select id="dateFilter" name="dateFilter" {...bindings["dateFilter"]}>
              <option value="all">
                All Dates
              </option>
              <option value="today">
                Today
              </option>
              <option value="week">
                This Week
              </option>
              <option value="month">
                This Month
              </option>
            </select>
          </div>
          <div className="table-container">
            <table className="appointment-table">
              <thead>
                <tr>
                  <th>
                    ID
                  </th>
                  <th>
                    Pet
                  </th>
                  <th>
                    Owner
                  </th>
                  <th>
                    Date
                  </th>
                  <th>
                    Time
                  </th>
                  <th>
                    Groomer
                  </th>
                  <th>
                    Status
                  </th>
                  <th>
                    Payment
                  </th>
                  <th>
                    Total
                  </th>
                  <th>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody id="appointmentTableBody" {...bindings["appointmentTableBody"]} />
            </table>
            <div id="appointmentPagination" className="pagination" {...bindings["appointmentPagination"]} />
          </div>
        </section>
      </div>
    </PageDocument>
  )
}
