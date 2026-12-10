import { Pets, UpcomingAppointments } from '../components/CustomerOverview.jsx'
import { Link } from 'react-router-dom'
import { CustomerSidebar } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'

const stylesheets = [
  '../styles/styles.css',
  '../styles/customer/sidebar.css',
  '../styles/customer/dashboard-dev.css',
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
]

export default function DashboardDev() {
  return (
    <PageDocument title="Pawlendar | Dashboard" stylesheets={stylesheets} bodyAttributes={{"data-active-nav": "overview"}}>
      <main className="dashboard-layout">
        <CustomerSidebar />
        <section className="content-panel">
          <div className="content-wrapper">
            <header className="dashboard-header">
              <h1>
                Dashboard Overview
              </h1>
              <p>
                 Welcome back! Here's what's happening with your pets today. 
              </p>
            </header>
            <hr />
            <section className="pets-section">
              <div className="section-header">
                <h3>
                  My Pets
                </h3>
                <a href="#">
                  View All
                </a>
              </div>
              <div className="pet-grid">
                <Pets />
                <Link to="/customer/add-pets-menu.html" className="pet-card add-pet-card">
                  <i className="fa-solid fa-plus" />
                  <span>
                    Add Pet
                  </span>
                </Link>
              </div>
            </section>
            <hr />
            <section className="appointments-section">
              <div className="section-header">
                <h3>
                  Upcoming Appointments
                </h3>
                <a href="#">
                  View Calendar
                </a>
              </div>
              <UpcomingAppointments />
            </section>
          </div>
        </section>
      </main>
    </PageDocument>
  )
}
