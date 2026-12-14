export default function AboutOurCoreValuesSection() {
  return (
    <section className="section paws-bg">
      <div className="section-head center">
        <p className="label">What we stand for</p>
        <h2>Our Core Values</h2>
      </div>
      <div className="ticket-row">
        <div className="ticket">
          <div className="ticket-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--clay)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20c-4-2.4-8-5.4-8-9.6C4 7.4 6.2 5 9 5c1.4 0 2.6.7 3 1.8C12.4 5.7 13.6 5 15 5c2.8 0 5 2.4 5 5.4 0 4.2-4 7.2-8 9.6Z" />
              <path d="M9 10.4v2.6M12 9.5v3.5M15 10.4v2.6" />
            </svg>
          </div>
          <h3>Safety First</h3>
          <p>
            Every decision we make starts with your pet's physical safety and emotional comfort.
          </p>
        </div>
        <div className="ticket">
          <div className="ticket-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--clay)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3.5c.5 3 1.6 4.4 4.5 5-2.9.6-4 2-4.5 5-.5-3-1.6-4.4-4.5-5 2.9-.6 4-2 4.5-5Z" />
              <path d="M19 14c.3 1.6.9 2.3 2.5 2.6-1.6.3-2.2 1-2.5 2.6-.3-1.6-.9-2.3-2.5-2.6 1.6-.3 2.2-1 2.5-2.6Z" />
            </svg>
          </div>
          <h3>Absolute Integrity</h3>
          <p>
            Transparent matching, verified professional groomers, and no hidden scheduling fees.
          </p>
        </div>
        <div className="ticket">
          <div className="ticket-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--clay)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="8" cy="8.5" r="2.6" />
              <circle cx="16" cy="8.5" r="2.6" />
              <path d="M3.5 19c.5-3 2.2-4.6 4.5-4.6s4 1.6 4.5 4.6M11.5 19c.5-3 2.2-4.6 4.5-4.6s4 1.6 4.5 4.6" />
            </svg>
          </div>
          <h3>Community Focus</h3>
          <p>Supporting local pet groomers and creating happier urban neighborhoods for animals.</p>
        </div>
      </div>
    </section>
  )
}
