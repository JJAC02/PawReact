import { Link } from 'react-router-dom'

export default function LoyalMembershipSixVisitsFillTheSection({ bindings }) {
  return (
    <section className="loyalty-hero">
      <div className="hero-copy">
        <span className="eyebrow">
          Pawlendar Rewards
        </span>
        <h1>
          Six visits fill the card.
          <br />
          Every fill earns more off.
        </h1>
        <p>
          Book a grooming session, get a stamp. Watch the card fill up and your discount grow, all the way to Gold.
        </p>
        <div className="hero-actions">
          <Link to="/appointment.html" className="main-btn">
            Book a visit
          </Link>
          <a href="#tiers" className="text-link">
            See how tiers work 
            <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
      </div>
      <div className="stamp-card" aria-label="Loyalty stamp card, 4 of 6 visits completed">
        <div className="stamp-card-head">
          <span className="stamp-card-title">
            Member card
          </span>
          <span className="stamp-card-tier" id="level" {...bindings["level"]}>{bindings["level"]?.children ?? "Silver"}</span>
        </div>
        <div className="stamp-row" id="stamp-row" {...bindings["stamp-row"]}>
          <span className="stamp is-filled">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="stamp is-filled">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="stamp is-filled">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="stamp is-filled">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="stamp is-next">
            <i className="fa-solid fa-paw" />
          </span>
          <span className="stamp">
            <i className="fa-solid fa-paw" />
          </span>
        </div>
        <div className="stamp-card-foot">
          <span>
            <strong id="appointments" {...bindings["appointments"]}>{bindings["appointments"]?.children ?? "4"}</strong>
             visits stamped
          </span>
          <span id="next-level" {...bindings["next-level"]}>{bindings["next-level"]?.children ?? "2 more to Gold"}</span>
        </div>
      </div>
    </section>
  )
}
