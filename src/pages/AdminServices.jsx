import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAdminServices } from '../hooks/useAdminTables.jsx'

const stylesheets = [
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/admin/admin-services.css',
  '../styles/navbar.css',
  '../styles/paw-pattern.css',
]

export default function AdminServices() {
  const bindings = useAdminServices()
  return (
    <PageDocument title="Pawlendar | Services" stylesheets={stylesheets}>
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
        <section className="services-hero paws-bg">
          <div className="services-content">
            <h1>
              Service Management
            </h1>
            <p>
               Add, edit, and manage all grooming services offered by Pawlendar. 
            </p>
            <Link to="/admin/service-form.html" className="add-service-btn">
              <i className="fa-solid fa-plus" />
              Add New Service 
            </Link>
            <Link to="/admin/package-form.html" className="add-service-btn">
              <i className="fa-solid fa-plus" />
              Add New Package 
            </Link>
          </div>
        </section>
        <section className="services-wrapper">
          <div className="services-card">
            <div className="services-title">
              <h2>
                Available Services
              </h2>
              <div className="title-actions">
                <span id="serviceCount" {...bindings["serviceCount"]}>{bindings["serviceCount"]?.children ?? "0 Services"}</span>
                <label className="switch">
                  <input type="checkbox" id="serviceArchiveToggle" name="serviceArchiveToggle" {...bindings["serviceArchiveToggle"]} />
                  <span className="slider" />
                </label>
              </div>
            </div>
            <p className="toggle-label" id="serviceToggleText" {...bindings["serviceToggleText"]}>{bindings["serviceToggleText"]?.children ?? "Showing Active Services"}</p>
            <table className="services-table">
              <thead>
                <tr>
                  <th>
                    ID
                  </th>
                  <th>
                    Service
                  </th>
                  <th>
                    Category
                  </th>
                  <th>
                    Description
                  </th>
                  <th>
                    Price
                  </th>
                  <th>
                    Duration
                  </th>
                  <th>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody id="serviceTable" {...bindings["serviceTable"]} />
            </table>
            <div id="servicePagination" className="pagination" {...bindings["servicePagination"]} />
          </div>
        </section>
        <section className="services-wrapper">
          <div className="services-card">
            <div className="services-title">
              <h2>
                Available Packages
              </h2>
              <div className="title-actions">
                <span id="packageCount" {...bindings["packageCount"]}>{bindings["packageCount"]?.children ?? "0 Packages"}</span>
                <label className="switch">
                  <input type="checkbox" id="packageArchiveToggle" name="packageArchiveToggle" {...bindings["packageArchiveToggle"]} />
                  <span className="slider" />
                </label>
              </div>
            </div>
            <p className="toggle-label" id="packageToggleText" {...bindings["packageToggleText"]}>{bindings["packageToggleText"]?.children ?? "Showing Active Packages"}</p>
            <table className="services-table">
              <thead>
                <tr>
                  <th>
                    ID
                  </th>
                  <th>
                    Package
                  </th>
                  <th>
                    Description
                  </th>
                  <th>
                    Price
                  </th>
                  <th>
                    Duration
                  </th>
                  <th>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody id="packageTable" {...bindings["packageTable"]} />
            </table>
            <div id="packagePagination" className="pagination" {...bindings["packagePagination"]} />
          </div>
        </section>
      </div>
    </PageDocument>
  )
}
