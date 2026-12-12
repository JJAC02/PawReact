import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link, useLocation } from 'react-router-dom'
import image1 from '../assets/migrated/admin/images/trixie.jpg'
import PageDocument from '../layouts/PageDocument.jsx'
import { usePackageForm } from '../hooks/useAdminForms.jsx'

const stylesheets = [
  '../styles/styles.css',
  '../styles/admin/package-form.css',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
  '../styles/navbar.css',
]

export default function PackageForm() {
  const editing = useLocation().pathname.endsWith('-edit.html')
  const bindings = usePackageForm(editing ? 'package-form-edit' : 'package-form')
  return (
    <PageDocument
      title={editing ? 'Pawlendar | Edit Package' : 'Pawlendar | Package Form'}
      stylesheets={editing ? stylesheets : [...stylesheets, '../styles/paw-pattern.css']}
    >
      <div id="app" style={{ display: 'none' }} {...bindings.app}>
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
        <div className="register-container">
          <div className="register-left paws-bg">
            <div className="logo">
              <i className="fa-solid fa-paw" />
              Pawlendar
            </div>
            <h1>Manage Grooming Services</h1>
            <p>
              Create new grooming services for customers. Fill in the service details, pricing, and
              estimated duration before saving them to the catalog.
            </p>
            <div className="pet-image">
              <img src={image1} alt="Trixie the cat" />
            </div>
          </div>
          <div className="register-right">
            <h2>{editing ? 'Edit Package' : 'Add New Package'}</h2>
            <p className="subtitle">
              {editing
                ? 'Update the details of your grooming package.'
                : 'Create a grooming package by combining multiple services into one offer.'}
            </p>
            <form id="packageForm" {...bindings.packageForm}>
              <div className="input-group">
                <label className="required">Package Name</label>
                <input
                  id="package_name"
                  type="text"
                  placeholder="Enter package name"
                  required
                  name="package_name"
                  {...bindings.package_name}
                />
              </div>
              <div className="input-group">
                <label className="required">Package Description</label>
                <textarea
                  id="description"
                  rows="5"
                  placeholder="Describe the package..."
                  required
                  name="description"
                  {...bindings.description}
                />
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label className="required">Price (₱)</label>
                  <input
                    id="package_price"
                    type="number"
                    placeholder="Set starting price"
                    required
                    name="package_price"
                    {...bindings.package_price}
                  />
                </div>
                <div className="input-group">
                  <label className="required">Total Duration</label>
                  <div
                    id="packageDuration"
                    className="readonly-input"
                    {...bindings.packageDuration}
                  >
                    {bindings.packageDuration?.children ?? '0 minutes'}
                  </div>
                </div>
              </div>
              <div className="input-group">
                <label className="required">Included Services</label>
                <input
                  type="text"
                  id="serviceSearch"
                  placeholder="Search services..."
                  name="serviceSearch"
                  {...bindings.serviceSearch}
                />
                <div id="serviceList" className="service-list" {...bindings.serviceList}>
                  {bindings.serviceList?.children ?? 'Loading services...'}
                </div>
              </div>
              <div className="package-summary">
                <div className="summary-row">
                  <span>Selected Services</span>
                  <strong id="selectedCount" {...bindings.selectedCount}>
                    {bindings.selectedCount?.children ?? '0'}
                  </strong>
                </div>
                <div className="summary-row">
                  <span>Total Duration</span>
                  <strong id="summaryDuration" {...bindings.summaryDuration}>
                    {bindings.summaryDuration?.children ?? '0 mins'}
                  </strong>
                </div>
                <div className="summary-row">
                  <span>Total Service Price</span>
                  <strong id="serviceTotal" {...bindings.serviceTotal}>
                    {bindings.serviceTotal?.children ?? '₱0'}
                  </strong>
                </div>
                <div className="summary-row savings">
                  <span>Customer Savings</span>
                  <strong id="packageSavings" {...bindings.packageSavings}>
                    {bindings.packageSavings?.children ?? '₱0'}
                  </strong>
                </div>
              </div>
              <button id="savePackageBtn" type="submit" disabled {...bindings.savePackageBtn}>
                {bindings.savePackageBtn?.children ?? 'Save Package'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageDocument>
  )
}
