import { AdminNavigation } from '../layouts/Navigation.jsx'
import { Link } from 'react-router-dom'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAdminDashboard } from '../hooks/useAdminReports.jsx'

const stylesheets = [
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/admin/admin-dashboard.css',
  '../styles/navbar.css',
  '../styles/paw-pattern.css',
]

export default function AdminDashboard() {
  const bindings = useAdminDashboard()
  return (
    <PageDocument title="Pawlendar | Admin Dashboard" stylesheets={stylesheets}>
      <div id="app" style={{"display": "none"}} {...bindings["app"]}>
        <header className="navbar">
          <Link to="/admin/admin-dashboard.html" className="brand brand-dark">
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
          <AdminNavigation />
          <div className="nav-auth">
            <a href="#" id="logoutBtn" className="btn-ghost-small" {...bindings["logoutBtn"]}>{bindings["logoutBtn"]?.children ?? "Logout"}</a>
          </div>
        </header>
        <section className="appointments-hero paws-bg">
          <div className="appointments-hero-content">
            <h1>
               Admin Dashboard 
            </h1>
            <p>
               Monitor today's grooming operations and appointment statistics. 
            </p>
          </div>
        </section>
        <section className="dashboard">
          <div className="dashboard-section">
            <h2>
               Today's Operations 
            </h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3 id="todayAppointments" {...bindings["todayAppointments"]}>{bindings["todayAppointments"]?.children ?? "0"}</h3>
                <p>
                   Today's Appointments 
                </p>
              </div>
              <div className="stat-card">
                <h3 id="checkedInPets" {...bindings["checkedInPets"]}>{bindings["checkedInPets"]?.children ?? "0"}</h3>
                <p>
                   Checked In 
                </p>
              </div>
              <div className="stat-card">
                <h3 id="groomingPets" {...bindings["groomingPets"]}>{bindings["groomingPets"]?.children ?? "0"}</h3>
                <p>
                   In Progress 
                </p>
              </div>
              <div className="stat-card">
                <h3 id="readyForPickup" {...bindings["readyForPickup"]}>{bindings["readyForPickup"]?.children ?? "0"}</h3>
                <p>
                   Ready for Pickup 
                </p>
              </div>
              <div className="stat-card">
                <h3 id="completedAppointments" {...bindings["completedAppointments"]}>{bindings["completedAppointments"]?.children ?? "0"}</h3>
                <p>
                   Completed 
                </p>
              </div>
              <div className="stat-card">
                <h3 id="cancelledAppointments" {...bindings["cancelledAppointments"]}>{bindings["cancelledAppointments"]?.children ?? "0"}</h3>
                <p>
                   Cancelled 
                </p>
              </div>
            </div>
          </div>
          <div className="dashboard-section">
            <h2>
               Business Summary 
            </h2>
            <div className="business-grid">
              <div className="business-card revenue">
                <h3 id="todayRevenue" {...bindings["todayRevenue"]}>{bindings["todayRevenue"]?.children ?? "₱0"}</h3>
                <p>
                   Today's Revenue 
                </p>
              </div>
              <div className="business-card">
                <h3 id="monthlyRevenue" {...bindings["monthlyRevenue"]}>{bindings["monthlyRevenue"]?.children ?? "₱0"}</h3>
                <p>
                   Monthly Revenue 
                </p>
              </div>
              <div className="business-card">
                <h3 id="averageSale" {...bindings["averageSale"]}>{bindings["averageSale"]?.children ?? "₱0"}</h3>
                <p>
                   Average Sale 
                </p>
              </div>
            </div>
          </div>
          <div className="dashboard-section">
            <h2>
              Monthly Reports
            </h2>
            <input type="month" id="reportMonth" name="reportMonth" {...bindings["reportMonth"]} />
            <div className="report-grid">
              <div className="report-card">
                <h3>
                  Sales This Month
                </h3>
                <div className="chart-container">
                  {bindings.salesChart.children}
                </div>
              </div>
              <div className="report-card">
                <h3>
                  Most Availed Services
                </h3>
                <div className="chart-container">
                  {bindings.servicesChart.children}
                </div>
              </div>
            </div>
          </div>
          <div className="dashboard-section">
            <h2>
               Shop Overview 
            </h2>
            <div className="overview-grid">
              <div className="overview-card">
                <h3 id="totalCustomers" {...bindings["totalCustomers"]}>{bindings["totalCustomers"]?.children ?? "0"}</h3>
                <p>
                   Customers 
                </p>
              </div>
              <div className="overview-card">
                <h3 id="totalPets" {...bindings["totalPets"]}>{bindings["totalPets"]?.children ?? "0"}</h3>
                <p>
                   Registered Pets 
                </p>
              </div>
              <div className="overview-card">
                <h3 id="activeGroomers" {...bindings["activeGroomers"]}>{bindings["activeGroomers"]?.children ?? "0"}</h3>
                <p>
                   Active Groomers 
                </p>
              </div>
            </div>
          </div>
          <div className="dashboard-section">
            <h2>
               Loyalty Members 
            </h2>
            <div className="loyalty-grid">
              <div className="loyalty-card bronze">
                <h3 id="bronzeMembers" {...bindings["bronzeMembers"]}>{bindings["bronzeMembers"]?.children ?? "0"}</h3>
                <p>
                   Bronze Members 
                </p>
              </div>
              <div className="loyalty-card silver">
                <h3 id="silverMembers" {...bindings["silverMembers"]}>{bindings["silverMembers"]?.children ?? "0"}</h3>
                <p>
                   Silver Members 
                </p>
              </div>
              <div className="loyalty-card gold">
                <h3 id="goldMembers" {...bindings["goldMembers"]}>{bindings["goldMembers"]?.children ?? "0"}</h3>
                <p>
                   Gold Members 
                </p>
              </div>
            </div>
          </div>
          <div className="dashboard-section">
            <div className="dashboard-lower">
              <div className="dashboard-panel">
                <h2>
                   Upcoming Appointments 
                </h2>
                <table className="mini-table">
                  <thead>
                    <tr>
                      <th>
                         Time 
                      </th>
                      <th>
                         Pet 
                      </th>
                      <th>
                         Owner 
                      </th>
                      <th>
                         Groomer 
                      </th>
                    </tr>
                  </thead>
                  <tbody id="upcomingTable" {...bindings["upcomingTable"]} />
                </table>
              </div>
              <div className="dashboard-panel">
                <h2>
                   Recent Activity 
                </h2>
                <div id="activityList" {...bindings["activityList"]} />
              </div>
            </div>
          </div>
          <p className="updated">
             Last Updated: 
            <span id="lastUpdated" {...bindings["lastUpdated"]} />
          </p>
        </section>
      </div>
    </PageDocument>
  )
}
