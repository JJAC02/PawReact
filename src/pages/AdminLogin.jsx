import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAuthForm } from '../hooks/useAuthForm.js'

const stylesheets = [
  '../styles/styles.css',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap',
  '../styles/admin/admin-login.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
  '../styles/navbar.css',
]

export default function AdminLogin() {
  const bindings = useAuthForm('admin-login')
  return (
    <PageDocument title="Pawlendar | Admin Login" stylesheets={stylesheets}>
      <div className="main-container">
        <div className="left-panel paws-bg">
          <div className="logo-area">
            <i className="fa-solid fa-paw" />
            <span className="brand-name">Pawlendar Admin</span>
          </div>
          <h1 className="welcome-text">Admin Access</h1>
          <p className="sub-text">
            Securely manage appointments, services, and customer schedules from one place.
          </p>
          <div className="image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&q=80&w=600"
              alt="Admin workspace"
              className="pet-image"
            />
          </div>
        </div>
        <div className="right-panel">
          <div className="form-box">
            <h2 className="form-title">Admin Sign In</h2>
            <p className="form-subtitle">Enter your staff credentials to continue.</p>
            <form id="adminLoginForm" {...bindings.adminLoginForm}>
              <div className="input-group">
                <label htmlFor="email" className="required">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  required
                  name="email"
                  {...bindings.email}
                />
              </div>
              <div className="input-group">
                <label htmlFor="password" className="required">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  required
                  name="password"
                  {...bindings.password}
                />
              </div>
              <div className="forgot-pass">
                <a href="#">Forgot Password?</a>
              </div>
              <button type="submit" className="btn-login">
                Log In
              </button>
            </form>
            <p className="switch-page">
              <Link to="/login.html">Back to Customer Login</Link>
            </p>
          </div>
        </div>
      </div>
    </PageDocument>
  )
}
