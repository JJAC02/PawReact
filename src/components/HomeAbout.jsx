import { Link } from 'react-router-dom'
import photo from '../assets/migrated/public/images/koby.jpg'

export default function HomeAbout() {
  return (
    <section className="section about" id="about">
      <div className="about-frame">
        <img src={photo} alt="Pet featured by Pawlendar" />
      </div>
      <div>
        <span className="label">
          About Pawlendar
        </span>
        <h2>
          Built to keep grooming day stress-free
        </h2>
        <p>
          Pawlendar is a pet grooming scheduler designed to help pet owners manage their pets' grooming needs. From pet profiles to appointments, Pawlendar keeps everything organized and easy to access for our furbabies and parents.
        </p>
        <Link className="btn-primary" to="/about.html">
          Explore More
        </Link>
      </div>
    </section>
  )
}
