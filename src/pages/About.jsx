import Footer from '../components/Footer.jsx'
import { PublicNavigation } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'
import AboutOurMissionIsSimpleSection from '../components/AboutOurMissionIsSimpleSection.jsx'
import AboutHowPawlendarStartedSection from '../components/AboutHowPawlendarStartedSection.jsx'
import AboutOurCoreValuesSection from '../components/AboutOurCoreValuesSection.jsx'

const stylesheets = [
  '../styles/public/index.css',
  '../styles/public/about.css',
  "https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap",
  '../styles/public/footer.css',
]

export default function About() {
  return (
    <PageDocument title="Pawlendar | About Us" stylesheets={stylesheets}>
      <PublicNavigation />
      <main className="main">
        <AboutOurMissionIsSimpleSection />
        <AboutHowPawlendarStartedSection />
        <AboutOurCoreValuesSection />
      </main>
      <div id="footer"><Footer /></div>
    </PageDocument>
  )
}
