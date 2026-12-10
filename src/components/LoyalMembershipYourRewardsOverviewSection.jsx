

export default function LoyalMembershipYourRewardsOverviewSection({ bindings }) {
  return (
    <section className="rewards-summary" aria-labelledby="summary-title">
      <div className="section-heading">
        <span className="eyebrow">
          Where you stand
        </span>
        <h2 id="summary-title" {...bindings["summary-title"]}>{bindings["summary-title"]?.children ?? "Your rewards overview"}</h2>
      </div>
      <div className="summary-grid">
        <article className="metric featured-metric">
          <span className="metric-icon">
            <i className="fa-solid fa-crown" />
          </span>
          <span className="label">
            Current tier
          </span>
          <strong className="value">
            Silver
          </strong>
          <span className="discount-pill" id="discount" {...bindings["discount"]}>{bindings["discount"]?.children ?? "10% off every visit"}</span>
        </article>
        <article className="metric">
          <span className="metric-icon">
            <i className="fa-solid fa-scissors" />
          </span>
          <span className="label">
            Completed visits
          </span>
          <strong className="value">
            4
          </strong>
          <span className="muted">
            Since you joined Pawlendar Rewards
          </span>
        </article>
        <article className="metric">
          <span className="metric-icon">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="label">
            Distance to Gold
          </span>
          <strong className="value">
            2 visits
          </strong>
          <span className="muted">
            Book by your next grooming date
          </span>
        </article>
      </div>
      <div className="progress-band" aria-label="Tier progress, 67 percent to Gold">
        <div className="progress-band-labels">
          <span>
            Silver
          </span>
          <span id="progress-text" {...bindings["progress-text"]}>{bindings["progress-text"]?.children ?? "67% to Gold"}</span>
          <span>
            Gold
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" id="progress-bar" style={{"width": "67%"}} {...bindings["progress-bar"]} />
        </div>
      </div>
    </section>
  )
}
