import { Link } from 'react-router-dom'
import image1 from '../assets/migrated/public/images/trixie.jpg'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAuthForm } from '../hooks/useAuthForm.js'

const stylesheets = [
  '../styles/styles.css',
  '../styles/public/index.css',
  '../styles/public/registration.css',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
]

export default function Registration() {
  const bindings = useAuthForm('registration')
  return (
    <PageDocument title="Pawlendar | Registration" stylesheets={stylesheets}>
      <div className="back-link">
        <a href="#" id="backBtn" {...bindings.backBtn}>
          <i className="fa-solid fa-arrow-left" />
          Back
        </a>
      </div>
      <div className="register-container">
        <div className="register-left paws-bg">
          <div className="logo">
            <i className="fa-solid fa-paw" />
            Pawlendar
          </div>
          <h1>Join Pawlendar Today!</h1>
          <p>Create your account and start taking better care of your furry friends!</p>
          <div className="pet-image">
            <img src={image1} alt="Cutie cat" />
          </div>
        </div>
        <div className="register-right">
          <h2>Create Account</h2>
          <p className="subtitle">Register to schedule your pet's grooming appointments.</p>
          <form id="registerForm" {...bindings.registerForm}>
            <div className="input-row">
              <div className="input-group">
                <label className="required">First Name</label>
                <input
                  type="text"
                  id="first_name"
                  placeholder="Enter your first name"
                  required
                  name="first_name"
                  {...bindings.first_name}
                />
              </div>
              <div className="input-group">
                <label className="required">Last Name</label>
                <input
                  type="text"
                  id="last_name"
                  placeholder="Enter your last name"
                  required
                  name="last_name"
                  {...bindings.last_name}
                />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label className="required">Email Address</label>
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
                <label className="required">Phone Number</label>
                <input
                  type="text"
                  id="phone_number"
                  placeholder="09XXXXXXXXX"
                  required
                  name="phone_number"
                  {...bindings.phone_number}
                />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label className="required">Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Create password"
                  required
                  name="password"
                  {...bindings.password}
                />
              </div>
              <div className="input-group">
                <label className="required">Confirm Password</label>
                <input
                  type="password"
                  id="confirm_password"
                  placeholder="Confirm password"
                  required
                  name="confirm_password"
                  {...bindings.confirm_password}
                />
              </div>
            </div>
            <button type="submit">Register</button>
          </form>
          <p className="login-text">
            Already have an account?
            <Link to="/login.html">Login</Link>
          </p>
        </div>
      </div>
    </PageDocument>
  )
}
