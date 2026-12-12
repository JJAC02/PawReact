const cards = [
  {
    title: 'Users',
    description: 'Create accounts and manage customer information.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#D9A441" strokeWidth="1.8">
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5 20c0-4 3.2-6.5 7-6.5S19 16 19 20" />
      </svg>
    ),
    variant: 'users-card',
  },
  {
    title: 'Pets',
    description: 'Store pet profiles, details, and special notes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#D9A441" strokeWidth="1.8">
        <path d="M4 20c0-5 4-8 8-8s8 3 8 8" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    variant: 'pets-card',
  },
  {
    title: 'Appointments',
    description: 'Track grooming schedules and upcoming bookings.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#D9A441" strokeWidth="1.8">
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M3.5 10h17" />
      </svg>
    ),
    variant: 'appointments-card',
  },
]

export default function HomeManagement() {
  return (
    <section className="section manage" id="services">
      <div className="section-head">
        <span className="label">Under the hood</span>
        <h2>Manage everything easily</h2>
      </div>
      <div className="manage-row">
        {cards.map(({ title, description, icon, variant }) => (
          <div className={'manage-card ' + variant} key={title}>
            {icon}
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
