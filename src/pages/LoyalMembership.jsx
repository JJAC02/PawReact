import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import PageDocument from '../layouts/PageDocument.jsx'
import LoyalMembershipSixVisitsFillTheSection from '../components/LoyalMembershipSixVisitsFillTheSection.jsx'
import LoyalMembershipYourRewardsOverviewSection from '../components/LoyalMembershipYourRewardsOverviewSection.jsx'
import LoyalMembershipTheMoreYouVisitSection from '../components/LoyalMembershipTheMoreYouVisitSection.jsx'
import LoyalMembershipYourPetSNextSection from '../components/LoyalMembershipYourPetSNextSection.jsx'

const stylesheets = [
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700;800&display=swap",
  '../styles/styles.css',
  '../styles/customer/loyal-membership.css',
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/navbar.css',
  '../styles/public/footer.css',
]

export default function LoyalMembership() {
  const bindings = { discount: { children: "10% off" }, "next-level": { children: "Next tier: Gold" }, "progress-text": { children: "67%" } }
  return (
    <PageDocument title="Pawlendar | Loyalty Rewards" stylesheets={stylesheets}>
      <header className="navbar">
        <Link to="/index.html" className="brand brand-dark">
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
        <nav className="nav-list">
          <Link to="/index.html">
            Home
          </Link>
          <Link to="/about.html" className="active">
            About
          </Link>
          <Link to="/service.html">
            Services
          </Link>
          <Link to="/staff-info.html">
            Staff
          </Link>
          <Link to="/appointment.html">
            Appointments
          </Link>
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
      <main className="loyalty-page">
        <LoyalMembershipSixVisitsFillTheSection bindings={bindings} />
        <LoyalMembershipYourRewardsOverviewSection bindings={bindings} />
        <LoyalMembershipTheMoreYouVisitSection bindings={bindings} />
        <LoyalMembershipYourPetSNextSection bindings={bindings} />
      </main>
      <div id="footer"><Footer /></div>
    </PageDocument>
  )
}
