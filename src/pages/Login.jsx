import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAuthForm } from '../hooks/useAuthForm.js'

const stylesheets = [
  '../styles/styles.css',
  '../styles/public/index.css',
  '../styles/public/login.css',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
]

export default function Login() {
  const bindings = useAuthForm('login')
  return (
    <PageDocument title="Pawlendar | Login" stylesheets={stylesheets}>
      <div className="back-link">
        <a href="#" id="backBtn" {...bindings.backBtn}>
          <i className="fa-solid fa-arrow-left" />
          Back
        </a>
      </div>
      <div className="main-container">
        <div className="left-panel paws-bg">
          <div className="logo-area">
            <i className="fa-solid fa-paw" />
            <span className="brand-name">Pawlendar</span>
          </div>
          <h1 className="welcome-text">Welcome Back!</h1>
          <p className="sub-text">Log in to keep track of your furry friend's grooming schedule.</p>
          <div className="image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600"
              alt="Cute Dog"
              className="pet-image"
            />
          </div>
        </div>
        <div className="right-panel">
          <div className="form-box">
            <h2 className="form-title">Log In</h2>
            <p className="form-subtitle">Enter your credentials to access your account.</p>
            <form id="loginForm" {...bindings.loginForm}>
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
              Don't have an account?
              <Link to="/registration.html">Register</Link>
            </p>
            <Link to="/admin/admin-login.html" className="admin-access">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </PageDocument>
  )
}
