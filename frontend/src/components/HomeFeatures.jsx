const cards = [
  {
    title: 'Easy scheduling',
    description:
      'Book grooming appointments quickly and conveniently, with real-time groomer availability.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#B85C3E" strokeWidth="1.8">
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M3.5 10h17" />
      </svg>
    ),
  },
  {
    title: 'Pet records',
    description:
      "Keep every pet's information, history, and special notes organized in one profile.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#8FA876" strokeWidth="1.8">
        <path d="M4 20c0-5 4-8 8-8s8 3 8 8" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: 'Quality grooming',
    description: 'Connect pets with professional groomers who match their needs and temperament.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#D9A441" strokeWidth="1.8">
        <path d="M6 6l12 12M18 6L6 18" />
        <circle cx="6" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
      </svg>
    ),
  },
]

export default function HomeFeatures() {
  return (
    <section className="section section-alt">
      <div className="section-head">
        <span className="label">Why Pawlendar</span>
        <h2>Everything a grooming day needs</h2>
      </div>
      <div className="ticket-row">
        {cards.map(({ title, description, icon }) => (
          <div className="ticket" key={title}>
            <div className="ticket-icon">{icon}</div>
            <h3>{title}</h3>
            <div className="ticket-perf">
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
