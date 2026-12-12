import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import avatar from '../assets/migrated/customer/images/default-profile.svg'
import { useResource } from '../hooks/useResource'
import { clearSession } from '../utils/api'

const publicLinks = [
  ['Home', '/index.html'],
  ['About', '/about.html'],
  ['Services', '/service.html'],
  ['Staff', '/staff-info.html'],
  ['Appointments', '/appointment.html'],
]
const customerLinks = [
  ['Overview', '/customer/dashboard-dev.html', 'fa-house'],
  ['Pets', '/customer/add-pets-menu.html', 'fa-paw'],
  ['Appointments', '/customer/appointments-menu.html', 'fa-calendar-days'],
]

export function PublicNavigation() {
  const { pathname } = useLocation()
  return (
    <header className="navbar">
      <Link to="/index.html" className="brand brand-dark">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="var(--clay)" aria-hidden="true">
          <ellipse cx="15" cy="18" rx="6.5" ry="5.5" />
          <circle cx="8.5" cy="9.5" r="3" />
          <circle cx="15" cy="6.5" r="3" />
          <circle cx="21.5" cy="9.5" r="3" />
        </svg>
        <span>Pawlendar</span>
      </Link>
      <nav className="nav-list" aria-label="Main navigation">
        {publicLinks.map(([label, to]) => (
          <NavLink
            key={to}
            to={to}
            className={pathname === '/' && label === 'Home' ? 'active' : undefined}
          >
            {label}
          </NavLink>
        ))}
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
  )
}

export function CustomerSidebar() {
  const { data: owner, error } = useResource('/api/users/me', true)
  const navigate = useNavigate()
  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <div className="profile-picture-ring">
          <img src={avatar} alt="Profile" className="profile-picture" />
        </div>
        <p className="welcome-text">Welcome!</p>
        <h2 className="owner-name">
          {owner
            ? `${owner.first_name} ${owner.last_name}`
            : error
              ? 'Profile unavailable'
              : 'Loading...'}
        </h2>
        <div className="owner-contact">
          <p className="owner-email">
            <i className="fa-solid fa-envelope" aria-hidden="true" />{' '}
            <span>{owner?.email || ''}</span>
          </p>
          <p className="owner-phone">
            <i className="fa-solid fa-phone" aria-hidden="true" />{' '}
            <span>{owner?.phone_number || ''}</span>
          </p>
        </div>
      </div>
      <nav className="sidebar-nav" aria-label="Customer navigation">
        {customerLinks.map(([label, to, icon]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <div className="nav-icon">
              <i className={`fa-solid ${icon}`} aria-hidden="true" />
            </div>
            <span>{label}</span>
          </NavLink>
        ))}
        <a
          href="/login.html"
          id="logoutBtn"
          className="nav-item logout"
          onClick={(event) => {
            event.preventDefault()
            if (!window.confirm('Are you sure you want to log out?')) return
            clearSession()
            navigate('/login.html', { replace: true })
          }}
        >
          <div className="nav-icon">
            <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />
          </div>
          <span>Log Out</span>
        </a>
      </nav>
    </aside>
  )
}

const adminLinks = [
  ['Dashboard', '/admin/admin-dashboard.html'],
  ['Appointments', '/admin/admin-appointment.html'],
  ['Calendar', '/admin/admin-calendar.html'],
  ['Services', '/admin/admin-services.html'],
  ['Staff', '/admin/admin-staff.html'],
]

export function AdminNavigation() {
  const { pathname } = useLocation()
  return (
    <nav className="nav-list" aria-label="Admin navigation">
      {adminLinks.map(([label, to]) => (
        <NavLink
          key={to}
          to={to}
          className={
            (label === 'Services' && /\/(?:service|package)-form/.test(pathname)) ||
            (label === 'Staff' && pathname.includes('/admin-staff-form'))
              ? 'active'
              : undefined
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
