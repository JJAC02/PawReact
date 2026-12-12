import WeeklyAvailability from '../components/WeeklyAvailability.jsx'
import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useGroomerForm } from '../hooks/useAdminForms.jsx'

const stylesheets = [
  '../styles/navbar.css',
  '../styles/admin/admin-staff-form.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
]

export default function AdminStaffForm() {
  const bindings = useGroomerForm('admin-staff-form')
  return (
    <PageDocument
      title="Pawlendar | Add Staff"
      stylesheets={stylesheets}
      bodyAttributes={{ 'data-active-nav': 'staff' }}
    >
      <header className="navbar">
        <Link to="/admin/admin-dashboard.html" className="brand brand-dark">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <ellipse cx="15" cy="18" rx="6.5" ry="5.5" fill="var(--clay)" />
            <circle cx="8.5" cy="9.5" r="3" fill="var(--clay)" />
            <circle cx="15" cy="6.5" r="3" fill="var(--clay)" />
            <circle cx="21.5" cy="9.5" r="3" fill="var(--clay)" />
          </svg>
          <span>Pawlendar</span>
        </Link>
        <AdminNavigation />
        <div className="nav-auth">
          <a href="#" id="logoutBtn" className="btn-ghost-small" {...bindings.logoutBtn}>
            {bindings.logoutBtn?.children ?? 'Logout'}
          </a>
        </div>
      </header>
      <main className="dashboard-layout">
        <section className="content-panel">
          <div className="content-wrapper">
            <header className="dashboard-header">
              <h1>Add New Staff</h1>
              <p>
                Fill in the staff member's information below to add them to your Pawlendar team.
              </p>
            </header>
            <hr />
            <form id="staffForm" {...bindings.staffForm}>
              <div className="form-row two-columns">
                <div className="input-group">
                  <label htmlFor="first_name" className="required">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first_name"
                    placeholder="Enter first name"
                    required
                    name="first_name"
                    {...bindings.first_name}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="last_name" className="required">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="last_name"
                    placeholder="Enter last name"
                    required
                    name="last_name"
                    {...bindings.last_name}
                  />
                </div>
              </div>
              <div className="form-row two-columns">
                <div className="input-group">
                  <label htmlFor="email" className="required">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="staff@pawlendar.com"
                    name="email"
                    {...bindings.email}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="phone_number" className="required">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone_number"
                    placeholder="09XX XXX XXXX"
                    maxLength="15"
                    required
                    name="phone_number"
                    {...bindings.phone_number}
                  />
                </div>
              </div>
              <div className="form-row two-columns">
                <div className="input-group">
                  <label htmlFor="specialization" className="required">
                    Specialization
                  </label>
                  <input
                    type="text"
                    id="specialization"
                    placeholder="e.g. Dog Grooming, Cat Grooming"
                    required
                    name="specialization"
                    {...bindings.specialization}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="hire_date" className="required">
                    Hire Date
                  </label>
                  <input
                    type="date"
                    id="hire_date"
                    required
                    name="hire_date"
                    {...bindings.hire_date}
                  />
                </div>
              </div>
              <p
                id="formError"
                className="form-error"
                style={{ display: 'none' }}
                {...bindings.formError}
              />
              <hr />
              <div className="availability-section">
                <h2 className="required">Weekly Availability</h2>
                <p className="availability-note">
                  Select the days the groomer is available and specify their working hours.
                </p>
                <div className="availability-table">
                  <div className="availability-header">
                    <span>Day</span>
                    <span>Available</span>
                    <span>Start</span>
                    <span>End</span>
                  </div>
                  <WeeklyAvailability bindings={bindings} />
                </div>
              </div>
              <div className="panel-buttons">
                <Link to="/admin/admin-staff.html" className="outline-btn">
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="main-btn"
                  id="saveStaffBtn"
                  {...bindings.saveStaffBtn}
                >
                  {bindings.saveStaffBtn?.children ?? 'Save Staff'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </PageDocument>
  )
}
