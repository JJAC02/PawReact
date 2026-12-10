import { Link } from 'react-router-dom'

export default function LoyalMembershipYourPetSNextSection() {
  return (
    <section className="rewards-cta">
      <div className="cta-copy">
        <span className="eyebrow">
          Keep the streak going
        </span>
        <h2>
          Your pet's next spa day earns the next stamp.
        </h2>
        <p>
          Book another grooming session and move one paw closer to Gold.
        </p>
      </div>
      <div className="cta-actions">
        <Link to="/customer/dashboard-dev.html" className="outline-btn">
          Back to dashboard
        </Link>
        <Link to="/appointment.html" className="main-btn">
          Book appointment
        </Link>
      </div>
    </section>
  )
}
