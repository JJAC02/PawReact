import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link, useLocation } from 'react-router-dom'
import image1 from '../assets/migrated/admin/images/trixie.jpg'
import PageDocument from '../layouts/PageDocument.jsx'
import { useServiceForm } from '../hooks/useAdminForms.jsx'

const stylesheets = [
  '../styles/styles.css',
  '../styles/admin/service-form.css',
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/navbar.css',
]

export default function ServiceForm() {
  const editing = useLocation().pathname.endsWith("-edit.html")
  const bindings = useServiceForm(editing ? "service-form-edit" : "service-form")
  return (
    <PageDocument title={editing ? "Pawlendar | Edit Service" : "Pawlendar | Service Form"} stylesheets={editing ? stylesheets : [...stylesheets, "../styles/paw-pattern.css"]}>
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
        <div className="register-container">
          <div className="register-left paws-bg">
            <div className="logo">
              <i className="fa-solid fa-paw" />
               Pawlendar 
            </div>
            <h1>
               Manage Grooming Services 
            </h1>
            <p>
               Create new grooming services for customers. Fill in the service details, pricing, and estimated duration before saving them to the catalog. 
            </p>
            <div className="pet-image">
              <img src={image1} alt="Trixie the cat" />
            </div>
          </div>
          <div className="register-right">
            <h2>
               {editing ? "Edit Service" : "Add New Service"} 
            </h2>
            <p className="subtitle">
               Fill in the details below to add a new grooming service to the Pawlendar catalog. 
            </p>
            <form id="serviceForm" {...bindings["serviceForm"]}>
              <div className="input-group">
                <label className="required">
                   Service Name 
                </label>
                <input id="service_name" type="text" placeholder="Enter service name" required name="service_name" {...bindings["service_name"]} />
              </div>
              <div className="input-group">
                <label className="required">
                   Category 
                </label>
                <select id="category" required name="category" {...bindings["category"]}>
                  <option value="">
                    Select a category
                  </option>
                  <option>
                    Bath
                  </option>
                  <option>
                    Hair
                  </option>
                  <option>
                    Nails
                  </option>
                  <option>
                    Ear Care
                  </option>
                  <option>
                    Dental
                  </option>
                  <option>
                    Skin Care
                  </option>
                  <option>
                    Spa
                  </option>
                </select>
              </div>
              <div className="input-group">
                <label className="required">
                   Service Description 
                </label>
                <textarea id="description" rows="5" placeholder="Describe the service..." required name="description" {...bindings["description"]} />
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label className="required">
                     Price (₱) 
                  </label>
                  <input id="price" type="number" placeholder="Set starting price" required name="price" {...bindings["price"]} />
                </div>
                <div className="input-group">
                  <label className="required">
                     Duration (Minutes) 
                  </label>
                  <input id="duration_minutes" type="number" placeholder="Enter duration in minutes" required name="duration_minutes" {...bindings["duration_minutes"]} />
                </div>
              </div>
              <button type="submit">
                 {editing ? "Update Service" : "Save Service"} 
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageDocument>
  )
}
