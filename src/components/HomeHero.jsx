import { Link } from 'react-router-dom'
import photo from '../assets/migrated/public/images/golden.jpg'

export default function HomeHero() {
  return (
    <section className="section hero" id="home">
      <div>
        <span className="label">
          Pet grooming, simplified
        </span>
        <h1>
          A happier pet
          <br />
          starts with 
          <em>
            better care
          </em>
        </h1>
        <p>
          Pawlendar keeps grooming schedules, pet records, and groomer availability in one calm, organized place. Every furbaby deserves their own spa day.
        </p>
        <div className="btn-row">
          <Link className="btn-primary" to="/login.html">
            Book Appointment
          </Link>
        </div>
      </div>
      <div className="dog-pic">
        <img src={photo} alt="Golden retriever" />
      </div>
    </section>
  )
}
