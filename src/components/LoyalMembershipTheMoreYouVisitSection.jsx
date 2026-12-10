

export default function LoyalMembershipTheMoreYouVisitSection({ bindings }) {
  return (
    <section className="tiers-section" id="tiers" aria-labelledby="tiers-title" {...bindings["tiers"]}>
      <div className="section-heading centered-heading">
        <span className="eyebrow">
          Membership levels
        </span>
        <h2 id="tiers-title" {...bindings["tiers-title"]}>{bindings["tiers-title"]?.children ?? "The more you visit, the more you keep"}</h2>
        <p>
          Your tier updates automatically the moment a grooming appointment is marked complete.
        </p>
      </div>
      <div className="tiers-path">
        <div className="tiers-line" aria-hidden="true" />
        <article className="tier-card" data-tier="Bronze">
          <span className="tier-icon bronze">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="tier-requirement">
            1 visit
          </span>
          <h3>
            Bronze
          </h3>
          <strong>
            5% off
          </strong>
          <p>
            Unlocked right after your first completed grooming visit.
          </p>
        </article>
        <article className="tier-card active-tier" data-tier="Silver">
          <span className="current-tier-badge">
            You're here
          </span>
          <span className="tier-icon silver">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="tier-requirement">
            3 visits
          </span>
          <h3>
            Silver
          </h3>
          <strong>
            10% off
          </strong>
          <p>
            Steady savings for returning Pawlendar customers.
          </p>
        </article>
        <article className="tier-card" data-tier="Gold">
          <span className="tier-icon gold">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="tier-requirement">
            6 visits
          </span>
          <h3>
            Gold
          </h3>
          <strong>
            15% off
          </strong>
          <p>
            Top-tier savings reserved for our most loyal pet parents.
          </p>
        </article>
      </div>
    </section>
  )
}
