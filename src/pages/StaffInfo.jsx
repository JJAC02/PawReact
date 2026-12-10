import Footer from '../components/Footer.jsx'
import { PublicNavigation } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'
import StaffInfoOfStyleSection from '../components/StaffInfoOfStyleSection.jsx'
import StaffInfoMeetOurGroomersSection from '../components/StaffInfoMeetOurGroomersSection.jsx'
import StaffInfoYourPetDeservesASection from '../components/StaffInfoYourPetDeservesASection.jsx'

const stylesheets = [
  '../styles/public/index.css',
  '../styles/public/staff-info.css',
  "https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap",
  '../styles/public/footer.css',
]

export default function StaffInfo() {
  return (
    <PageDocument title="Staff and Appointments | Pawlendar" stylesheets={stylesheets}>
      <PublicNavigation />
      <main className="main">
        <StaffInfoOfStyleSection />
        <StaffInfoMeetOurGroomersSection />
        <StaffInfoYourPetDeservesASection />
      </main>
      <div id="footer"><Footer /></div>
    </PageDocument>
  )
}
