import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAdminStaff } from '../hooks/useAdminTables.jsx'

const stylesheets = [
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/navbar.css',
  '../styles/paw-pattern.css',
  '../styles/admin/admin-staff.css',
]

export default function AdminStaff() {
  const bindings = useAdminStaff()
  return (
    <PageDocument title="Pawlendar | Staff Management" stylesheets={stylesheets}>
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
        <section className="staff-hero paws-bg">
          <div className="staff-content">
            <h1>
              Staff Management
            </h1>
            <p>
               Manage groomers, their information, and weekly availability. 
            </p>
            <Link to="/admin/admin-staff-form.html" className="add-staff-btn">
              <i className="fa-solid fa-plus" />
               Add Groomer 
            </Link>
          </div>
        </section>
        <section className="staff-wrapper">
          <div className="staff-card">
            <div className="staff-title">
              <h2>
                Groomers
              </h2>
              <div className="title-actions">
                <input type="text" id="searchInput" placeholder="Search groomer..." name="searchInput" {...bindings["searchInput"]} />
                <label className="switch">
                  <input type="checkbox" id="staffArchiveToggle" name="staffArchiveToggle" {...bindings["staffArchiveToggle"]} />
                  <span className="slider" />
                </label>
              </div>
            </div>
            <p className="toggle-label" id="staffToggleText" {...bindings["staffToggleText"]}>{bindings["staffToggleText"]?.children ?? "Showing Active Groomers"}</p>
            <table className="staff-table">
              <thead>
                <tr>
                  <th>
                    ID
                  </th>
                  <th>
                    Name
                  </th>
                  <th>
                    Specialization
                  </th>
                  <th>
                    Phone
                  </th>
                  <th>
                    Email
                  </th>
                  <th>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody id="staffTableBody" {...bindings["staffTableBody"]} />
            </table>
            <div id="pagination" className="pagination" {...bindings["pagination"]} />
          </div>
        </section>
        <div id="staffModal" className="modal" {...bindings["staffModal"]}>
          <div className="modal-content">
            <div className="modal-header">
              <h2>
                Groomer Details
              </h2>
              <button className="close-modal" {...bindings.closeStaff}>
                 × 
              </button>
            </div>
            <div id="detailsContainer" {...bindings["detailsContainer"]} />
          </div>
        </div>
      </div>
    </PageDocument>
  )
}
