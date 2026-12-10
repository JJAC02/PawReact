import { Packages } from './PublicCatalog.jsx'


export default function ServiceChooseThePerfectPackageSection() {
  return (
    <section className="section section-alt">
      <div className="section-head center">
        <p className="label">
          Complete Grooming Packages
        </p>
        <h2>
          Choose the Perfect Package
        </h2>
      </div>
      <div className="ticket-row" id="packagesGrid" ><Packages /></div>
    </section>
  )
}
