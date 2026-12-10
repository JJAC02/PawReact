import { Services } from './PublicCatalog.jsx'
import { Link } from 'react-router-dom'

export default function ServiceBuildYourOwnGroomingSection() {
  return (
    <section className="section section-alt paws-bg">
      <div className="section-head center">
        <p className="label">
          Individual Grooming Services
        </p>
        <h2>
          Build Your Own Grooming Session
        </h2>
      </div>
      <div className="stats-progress addon-panel" id="servicesContainer" ><Services /></div>
      <Link to="/login.html" className="btn-gold addon-cta">
        Ready? Book A Session Now
      </Link>
    </section>
  )
}
