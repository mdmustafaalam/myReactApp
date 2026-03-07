import './CTA.css'

export default function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="cta__inner">
        <p className="section-label cta__label">Start today</p>
        <h2 className="cta__title">
          Ready to elevate<br />
          <em>your craft?</em>
        </h2>
        <p className="cta__desc">
          Join over 2,400 studios and independent designers who<br />
          have made Lumière their creative foundation.
        </p>

        <div className="cta__plans">
          {[
            { name: 'Studio', price: '$29', desc: 'For individual designers and freelancers.' },
            { name: 'Team', price: '$79', desc: 'Up to 8 members. Shared libraries.', featured: true },
            { name: 'Agency', price: '$199', desc: 'Unlimited seats. Priority support.' },
          ].map(plan => (
            <div className={`cta__plan ${plan.featured ? 'cta__plan--featured' : ''}`} key={plan.name}>
              {plan.featured && <div className="cta__plan-badge">Most popular</div>}
              <div className="cta__plan-name">{plan.name}</div>
              <div className="cta__plan-price">
                {plan.price}<span>/mo</span>
              </div>
              <p className="cta__plan-desc">{plan.desc}</p>
              <a href="#" className="cta__plan-btn">
                {plan.featured ? 'Get started' : 'Choose plan'}
              </a>
            </div>
          ))}
        </div>

        <p className="cta__fine">No contracts. Cancel anytime. 14-day free trial included.</p>
      </div>
    </section>
  )
}
