import PageDocument from '../layouts/PageDocument.jsx'
import { useBooking } from '../hooks/useBooking.jsx'

const stylesheets = [
  '../styles/styles.css',
  '../styles/navbar.css',
  '../styles/customer/booking.css',
  "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
]

export default function Booking() {
  const bindings = useBooking()
  return (
    <PageDocument title="Pawlendar | Booking" stylesheets={stylesheets}>
      <main className="main-container">
        <div className="left-panel paws-bg">
          <div className="left-top">
            <div className="logo-area">
              <i className="fa-solid fa-paw" />
               Pawlendar 
            </div>
            <h1 className="welcome-text">
               Book Your Pet's Grooming Appointment 
            </h1>
            <p className="sub-text">
               Schedule your furry friend's grooming session in just a few clicks. Choose your preferred service, date, and time. 
            </p>
            <ul className="steps-list">
              <li>
                <span className="step-num">
                  1
                </span>
                <div>
                  <h4>
                    Select a package or service
                  </h4>
                  <p>
                    Choose the grooming package and any additional services for your pet.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">
                  2
                </span>
                <div>
                  <h4>
                    Choose a date and time
                  </h4>
                  <p>
                    Select your preferred appointment date, then pick one of the available time slots.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">
                  3
                </span>
                <div>
                  <h4>
                    Review and book
                  </h4>
                  <p>
                    Review your appointment details and submit your booking request.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="contact-card">
            <span className="contact-icon">
              <i className="fa-solid fa-envelope" />
            </span>
            <div>
              <span className="contact-label">
                Special requests or questions?
              </span>
              <a href="mailto:pawlendar@gmail.com">
                pawlendar@gmail.com
              </a>
            </div>
          </div>
        </div>
        <div className="right-panel">
          <div className="booking-content">
            <div className="form-box">
              <h2 className="form-title">
                Booking Form
              </h2>
              <p className="form-subtitle">
                 Fill in the details below. 
              </p>
              <form {...bindings["form"]}>
                <h3>
                  <i className="fa-solid fa-user" />
                   Owner Information
                </h3>
                <div className="summary-box">
                  <p>
                    <strong>
                      Name:
                    </strong>
                    <span id="ownerName" {...bindings["ownerName"]}>{bindings["ownerName"]?.children ?? "Loading..."}</span>
                  </p>
                  <p>
                    <strong>
                      Email:
                    </strong>
                    <span id="ownerEmail" {...bindings["ownerEmail"]}>{bindings["ownerEmail"]?.children ?? "Loading..."}</span>
                  </p>
                  <p>
                    <strong>
                      Phone:
                    </strong>
                    <span id="ownerPhone" {...bindings["ownerPhone"]}>{bindings["ownerPhone"]?.children ?? "Loading..."}</span>
                  </p>
                </div>
                <h3>
                  <i className="fa-solid fa-paw" />
                   Pet Information
                </h3>
                <div className="summary-box">
                  <p>
                    <strong>
                      Name:
                    </strong>
                    <span id="petName" {...bindings["petName"]}>{bindings["petName"]?.children ?? "Loading..."}</span>
                  </p>
                  <p>
                    <strong>
                      Species:
                    </strong>
                    <span id="petSpecies" {...bindings["petSpecies"]}>{bindings["petSpecies"]?.children ?? "Loading..."}</span>
                  </p>
                  <p>
                    <strong>
                      Breed:
                    </strong>
                    <span id="petBreed" {...bindings["petBreed"]}>{bindings["petBreed"]?.children ?? "Loading..."}</span>
                  </p>
                  <p>
                    <strong>
                      Size:
                    </strong>
                    <span id="petSize" {...bindings["petSize"]}>{bindings["petSize"]?.children ?? "Loading..."}</span>
                  </p>
                </div>
                <div className="input-group">
                  <label>
                    Packages
                  </label>
                  <input type="text" id="packageSearch" placeholder="Search packages..." name="packageSearch" {...bindings["packageSearch"]} />
                  <div id="packageList" className="selection-list" {...bindings["packageList"]}>{bindings["packageList"]?.children ?? "Loading packages..."}</div>
                </div>
                <div className="input-group">
                  <label>
                    Additional Services
                  </label>
                  <input type="text" id="serviceSearch" placeholder="Search services..." name="serviceSearch" {...bindings["serviceSearch"]} />
                  <div id="serviceList" className="selection-list" {...bindings["serviceList"]}>{bindings["serviceList"]?.children ?? "Loading services..."}</div>
                </div>
                <div className="input-group">
                  <label>
                     Appointment Date 
                  </label>
                  <input type="date" id="appointment_date" disabled name="appointment_date" {...bindings["appointment_date"]} />
                </div>
                <div className="input-group">
                  <label>
                     Available Time Slots 
                  </label>
                  <div id="slotContainer">{bindings.slotContainer.children}</div>
                </div>
                <div className="input-group">
                  <label>
                    Special Instructions
                  </label>
                  <textarea id="notes" placeholder="Anything we should know?" name="notes" {...bindings["notes"]} />
                </div>
                <h3>
                  <i className="fa-solid fa-receipt" />
                   Appointment Summary
                </h3>
                <div className="summary-box">
                  <p>
                    <strong>
                      Estimated Duration:
                    </strong>
                    <span id="duration" {...bindings["duration"]}>{bindings["duration"]?.children ?? "0 mins"}</span>
                  </p>
                  <p>
                    <strong>
                      Total Price:
                    </strong>
                     ₱
                    <span id="totalPrice" {...bindings["totalPrice"]}>{bindings["totalPrice"]?.children ?? "0"}</span>
                  </p>
                </div>
                <button type="submit" className="btn-login">
                   Book Appointment 
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </PageDocument>
  )
}

