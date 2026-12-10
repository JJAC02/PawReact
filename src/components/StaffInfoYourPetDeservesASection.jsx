import { Link } from 'react-router-dom'

export default function StaffInfoYourPetDeservesASection() {
  return (
    <section className="section paws-bg">
      <div className="staff-ad">
        <div className="staff-ad-content">
          <p className="label">
            Join the Pawlendar Family
          </p>
          <h2>
            Your pet deserves a spa day.
          </h2>
          <p>
             Book with our trusted professional groomers and enjoy stress-free appointments, personalized care, and premium grooming services your furry friend will love. 
          </p>
          <div className="staff-ad-buttons">
            <Link to="/appointment.html" className="btn-gold">
              Book an Appointment
            </Link>
            <Link to="/service.html" className="btn-ghost-small">
              View Services
            </Link>
          </div>
        </div>
        <div className="staff-ad-icon">
          <svg width="82" height="82" viewBox="0 0 30 30" fill="none">
            <ellipse cx="15" cy="18" rx="6.5" ry="5.5" fill="var(--clay)" />
            <circle cx="8.5" cy="9.5" r="3" fill="var(--clay)" />
            <circle cx="15" cy="6.5" r="3" fill="var(--clay)" />
            <circle cx="21.5" cy="9.5" r="3" fill="var(--clay)" />
          </svg>
        </div>
      </div>
    </section>
  )
}
