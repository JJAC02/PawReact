import { Groomers } from './PublicCatalog.jsx'


export default function StaffInfoMeetOurGroomersSection() {
  return (
    <section className="staff-section paws-bg">
      <h2>
        Meet Our Groomers
      </h2>
      <div className="staff-grid" id="staffGrid" ><Groomers /></div>
    </section>
  )
}
