import Footer from '../components/Footer.jsx'
import { PublicNavigation } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'
import ServiceForYourBestFriendSection from '../components/ServiceForYourBestFriendSection.jsx'
import ServiceChooseThePerfectPackageSection from '../components/ServiceChooseThePerfectPackageSection.jsx'
import ServiceBuildYourOwnGroomingSection from '../components/ServiceBuildYourOwnGroomingSection.jsx'

const stylesheets = [
  '../styles/public/index.css',
  '../styles/public/service.css',
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/public/footer.css',
]

export default function Service() {
  return (
    <PageDocument title="Pawlendar | Services" stylesheets={stylesheets}>
      <PublicNavigation />
      <main className="main">
        <ServiceForYourBestFriendSection />
        <ServiceChooseThePerfectPackageSection />
        <ServiceBuildYourOwnGroomingSection />
      </main>
      <div id="footer"><Footer /></div>
    </PageDocument>
  )
}
