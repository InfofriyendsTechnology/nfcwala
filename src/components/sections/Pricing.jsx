function Pricing() {
  const pricingPlans = [
    {
      name: 'Basic',
      price: '999',
      period: 'one-time',
      description: 'Perfect for individual professionals',
      features: [
        { text: '1 NFC Business Card', included: true },
        { text: 'Digital Profile Setup', included: true },
        { text: 'Basic Customization', included: true },
        { text: 'Email Support', included: true },
        { text: 'Analytics Dashboard', included: false }
      ],
      cta: 'Get Started',
      featured: false
    },
    {
      name: 'Pro',
      price: '1499',
      period: 'one-time',
      description: 'Ideal for growing businesses',
      features: [
        { text: '2 NFC Business Cards', included: true },
        { text: 'Premium Digital Profile', included: true },
        { text: 'Full Customization', included: true },
        { text: 'Analytics Dashboard', included: true },
        { text: 'Priority Support', included: true }
      ],
      cta: 'Get Started',
      featured: true
    },
    {
      name: 'Enterprise',
      price: '2999',
      period: 'one-time',
      description: 'For teams and organizations',
      features: [
        { text: '5 NFC Business Cards', included: true },
        { text: 'Team Management', included: true },
        { text: 'Advanced Analytics', included: true },
        { text: 'White-label Options', included: true },
        { text: '24/7 Support', included: true }
      ],
      cta: 'Contact Sales',
      featured: false
    }
  ]

  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="pricing__container">
        <header className="pricing__header">
          <h2 className="pricing__title" id="pricing-title">Simple, Transparent Pricing</h2>
          <p className="pricing__subtitle">
            Choose the perfect plan for your networking needs. No hidden fees, no surprises.
          </p>
        </header>
        <div className="pricing__grid">
          {pricingPlans.map((plan, index) => (
            <article 
              key={index}
              className={`pricing__item pricing-card ${plan.featured ? 'pricing-card--featured' : ''}`}
            >
              {plan.featured && (
                <div className="pricing-card__badge">
                  <span>Most Popular</span>
                </div>
              )}
              <header className="pricing-card__header">
                <h3 className="pricing-card__name">{plan.name}</h3>
                <div className="pricing-card__price">
                  <span className="pricing-card__currency">₹</span>
                  <span className="pricing-card__amount">{plan.price}</span>
                  <span className="pricing-card__period">{plan.period}</span>
                </div>
                <p className="pricing-card__description">{plan.description}</p>
              </header>
              <ul className="pricing-card__features">
                {plan.features.map((feature, idx) => (
                  <li 
                    key={idx}
                    className={`pricing-card__feature ${!feature.included ? 'pricing-card__feature--disabled' : ''}`}
                  >
                    <i className={`fas fa-${feature.included ? 'check' : 'times'}`} aria-hidden="true"></i>
                    {feature.text}
                  </li>
                ))}
              </ul>
              <footer className="pricing-card__footer">
                <button className={`pricing-card__cta btn ${plan.featured ? 'btn--primary' : 'btn--secondary'}`}>
                  {plan.cta}
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
