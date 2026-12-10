import HomeHero from '../components/HomeHero.jsx'
import HomeFeatures from '../components/HomeFeatures.jsx'
import HomeAbout from '../components/HomeAbout.jsx'
import HomeBookingSteps from '../components/HomeBookingSteps.jsx'
import HomeManagement from '../components/HomeManagement.jsx'
import Footer from '../components/Footer.jsx'
import { PublicNavigation } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'

const stylesheets = [
  '../styles/public/index.css',
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap",
  '../styles/public/footer.css',
]

export default function Home() {
  return (
    <PageDocument title="Pawlendar" stylesheets={stylesheets}>
      <PublicNavigation />
      <main className="main">
        <HomeHero />
        <HomeFeatures />
        <HomeAbout />
        <HomeBookingSteps />
        <HomeManagement />
        <div id="footer"><Footer /></div>
      </main>
    </PageDocument>
  )
}
