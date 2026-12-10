import { Link } from 'react-router-dom'
import { PublicNavigation } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'

const stylesheets = [
  '../styles/public/index.css',
  '../styles/public/appointment.css',
  "https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
]

export default function Appointment() {
  return (
    <PageDocument title="Pawlendar | Appointment" stylesheets={stylesheets} bodyAttributes={{"class": "paws-bg"}}>
      <PublicNavigation />
      <main className="booking-container">
        <div className="booking-header">
          <span className="label">
            Book in 4 Easy Steps
          </span>
          <h1>
            Book Your Pet's Grooming Session
          </h1>
          <p>
            Pawlendar makes pet grooming simple. Where every furbaby deserves their own spa day!
          </p>
        </div>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">
              <i className="fa-solid fa-user" />
            </div>
            <span className="step-tag">
              Step 1
            </span>
            <h3>
              Log In or Create an Account
            </h3>
            <p>
              Sign in to your Pawlendar account or create one to access your pets, appointments, and booking history.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">
              <i className="fa-solid fa-paw" />
            </div>
            <span className="step-tag">
              Step 2
            </span>
            <h3>
              {"Choose Your Pet & Grooming Service"}
            </h3>
            <p>
              Choose one of your registered pets and select the grooming service or package you'd like to book.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">
              <i className="fa-solid fa-calendar-days" />
            </div>
            <span className="step-tag">
              Step 3
            </span>
            <h3>
              Choose a Schedule
            </h3>
            <p>
              Select an available date and time. Pawlendar automatically assigns an available groomer for your appointment.
            </p>
          </div>
          <div className="step-card highlight-card">
            <div className="step-number">
              <i className="fa-solid fa-check" />
            </div>
            <span className="step-tag">
              Step 4
            </span>
            <h3>
              Confirm Appointment
            </h3>
            <p>
              Review your appointment details and confirm your booking. You'll receive updates as your appointment progresses..
            </p>
            <div className="summary-box">
              <Link to="/login.html" className="main-btn">
                Book Appointment 
                <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </PageDocument>
  )
}
