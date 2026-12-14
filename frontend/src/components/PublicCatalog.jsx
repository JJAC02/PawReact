import avatar from '../assets/migrated/public/images/default-profile.svg'
import { useResource } from '../hooks/useResource'

function Catalog({ path, empty, children }) {
  const { data, error, loading } = useResource(path)
  if (loading) return <p role="status">Loading...</p>
  if (error)
    return (
      <p className="services-empty" role="alert">
        Unable to load this information at the moment.
      </p>
    )
  if (!data?.length) return <p className="services-empty">{empty}</p>
  return children(data)
}

const price = (value) => `₱${Number(value).toFixed(2)}`

export function Packages() {
  return (
    <Catalog path="/api/packages" empty="No packages available.">
      {(packages) =>
        packages.map((pkg) => (
          <div className="ticket" key={pkg.package_id}>
            <div className="ticket-icon">
              <i className="fa-solid fa-paw" aria-hidden="true" />
            </div>
            <h3>{pkg.package_name}</h3>
            <p>{pkg.description}</p>
            <div className="ticket-foot">
              <span className="ticket-price">{price(pkg.package_price)}</span>
            </div>
          </div>
        ))
      }
    </Catalog>
  )
}

export function Services() {
  return (
    <Catalog path="/api/services" empty="No individual services available.">
      {(services) =>
        services.map((service) => (
          <div className="addon-row" key={service.service_id}>
            <div>
              <p className="addon-name">{service.service_name}</p>
              <p className="addon-desc">{service.description}</p>
            </div>
            <span className="addon-price">{price(service.price)}</span>
          </div>
        ))
      }
    </Catalog>
  )
}

export function Groomers() {
  return (
    <Catalog path="/api/groomers" empty="Our grooming team information will be available soon.">
      {(staff) =>
        staff.map((groomer) => (
          <div className="staff-card" key={groomer.groomer_id ?? groomer.staff_id}>
            <div className="staff-avatar">
              <img src={avatar} alt="" />
            </div>
            <h3>
              {groomer.first_name} {groomer.last_name}
            </h3>
            <p>{groomer.specialization}</p>
            <ul>
              <li>Daily Capacity: {groomer.max_daily_appointments} appointments</li>
              <li>Working Hours: 10:00 AM – 7:00 PM</li>
            </ul>
          </div>
        ))
      }
    </Catalog>
  )
}
