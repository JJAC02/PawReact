import { Link } from 'react-router-dom'

const cards = [
  { title: 'Log In or Create an Account', description: 'Sign in to your Pawlendar account or create one to access your pets, appointments, and booking history.' },
  { title: 'Choose Your Pet & Grooming Service', description: "Choose one of your registered pets and select the grooming service you'd like." },
  { title: 'Choose a Schedule', description: 'Select an available date and time.' },
  { title: 'Confirm appointment', description: 'Lock in the booking and get a reminder.' },
]

export default function HomeBookingSteps() {
  return (
    <section className="section section-alt" id="appointments">
      <div className="section-head">
        <span className="label">
          Booking
        </span>
        <h2>
          Book your pet's grooming session
        </h2>
      </div>
      <div className="steps-wrap">
        {cards.map(({ title, description }, index) => (
          <div className="step" key={title}>
            <div className="paw-num">{index + 1}</div>
            <div><h4>{title}</h4><p>{description}</p></div>
          </div>
        ))}
      </div>
      <Link className="btn-primary" to="/login.html">
        Schedule Now
      </Link>
    </section>
  )
}
