import { CustomerSidebar } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'
import { useCustomerAppointments } from '../hooks/useCustomerAppointments.jsx'

const stylesheets = [
  '../styles/styles.css',
  '../styles/customer/sidebar.css',
  '../styles/customer/appointments-menu.css',
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
]

export default function AppointmentsMenu() {
  const bindings = useCustomerAppointments()
  return (
    <PageDocument title="Pawlendar | Dashboard" stylesheets={stylesheets} bodyAttributes={{"data-active-nav": "appointments"}}>
      <main className="dashboard-layout">
        <CustomerSidebar />
        <section className="content-panel">
          <div className="content-wrapper">
            <header className="dashboard-header">
              <h1>
                Appointments
              </h1>
              <p>
                 View and manage all of your grooming appointments. 
              </p>
            </header>
            <hr />
            <section className="appointments-page">
              <div className="appointments-toolbar">
                <input type="text" id="appointmentSearch" placeholder="Search by pet or groomer..." name="appointmentSearch" {...bindings["appointmentSearch"]} />
                <div className="toolbar-filters">
                  <div className="filter-group">
                    <select defaultValue="upcoming" id="timeFilter" name="timeFilter" {...bindings["timeFilter"]}>
                      <option value="all">
                        All
                      </option>
                      <option value="today">
                        Today
                      </option>
                      <option value="tomorrow">
                        Tomorrow
                      </option>
                      <option value="week">
                        This Week
                      </option>
                      <option value="upcoming">
                        Upcoming
                      </option>
                      <option value="past">
                        Past
                      </option>
                    </select>
                  </div>
                  <div className="filter-group">
                    <select id="statusFilter" name="statusFilter" {...bindings["statusFilter"]}>
                      <option value="all">
                        All Statuses
                      </option>
                      <option value="Scheduled">
                        Scheduled
                      </option>
                      <option value="Checked In">
                        Checked In
                      </option>
                      <option value="In Progress">
                         In Progress 
                      </option>
                      <option value="Ready for Pickup">
                         Ready for Pickup 
                      </option>
                      <option value="Completed">
                         Completed 
                      </option>
                      <option value="Cancelled">
                         Cancelled 
                      </option>
                      <option value="No Show">
                         No Show 
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="appointments-grid" id="appointmentsGrid" {...bindings["appointmentsGrid"]} />
            </section>
          </div>
        </section>
      </main>
      <div id="appointmentModal" className="modal" {...bindings["appointmentModal"]}>
        <div className="modal-card">
          <button type="button" className="modal-close" {...bindings.closeModal}>
             × 
          </button>
          <h2>
            Appointment Details
          </h2>
          <span id="modalStatus" className="modal-status" {...bindings["modalStatus"]} />
          <div className="modal-grid">
            <div>
              <label>
                Date
              </label>
              <p id="modalDate" {...bindings["modalDate"]} />
            </div>
            <div>
              <label>
                Pet
              </label>
              <p id="modalPet" {...bindings["modalPet"]} />
            </div>
            <div>
              <label>
                Groomer
              </label>
              <p id="modalGroomer" {...bindings["modalGroomer"]} />
            </div>
            <div>
              <label>
                Payment
              </label>
              <p id="modalPayment" {...bindings["modalPayment"]} />
            </div>
            <div>
              <label>
                Total
              </label>
              <p id="modalTotal" {...bindings["modalTotal"]} />
            </div>
          </div>
          <div className="modal-section">
            <h3>
              Packages
            </h3>
            <ul id="modalPackages" {...bindings["modalPackages"]} />
          </div>
          <div className="modal-section">
            <h3>
              Services
            </h3>
            <ul id="modalServices" {...bindings["modalServices"]} />
          </div>
          <div className="modal-section">
            <h3>
              Special Instructions
            </h3>
            <p id="modalNotes" {...bindings["modalNotes"]} />
          </div>
        </div>
      </div>
    </PageDocument>
  )
}
