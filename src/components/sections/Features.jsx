function Features() {
  const features = [
    {
      icon: 'fas fa-zap',
      title: 'Instant Connection',
      description: 'Share all your contact information instantly with a simple tap. No apps required.',
      delay: '100'
    },
    {
      icon: 'fas fa-palette',
      title: 'Premium Design',
      description: 'Sleek, modern cards that make a lasting impression with premium materials and finishes.',
      delay: '200'
    },
    {
      icon: 'fas fa-cog',
      title: 'Fully Customizable',
      description: 'Personalize your digital profile with custom colors, layouts, and branding elements.',
      delay: '300'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Real-time Analytics',
      description: 'Track engagement and connections with detailed analytics and insights.',
      delay: '400'
    },
    {
      icon: 'fas fa-leaf',
      title: 'Eco-Friendly',
      description: 'Reduce paper waste with reusable digital business cards that last forever.',
      delay: '500'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Secure & Private',
      description: 'Enterprise-grade security with full control over your data and privacy settings.',
      delay: '600'
    }
  ]

  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <div className="features__container">
        <header className="features__header">
          <h2 className="features__title" id="features-title">Why Choose NFCWala?</h2>
          <p className="features__subtitle">
            Experience the next generation of business networking with our cutting-edge NFC technology
          </p>
        </header>
        <div className="features__grid">
          {features.map((feature, index) => (
            <article 
              key={index} 
              className="features__item feature-card" 
              data-aos="fade-up" 
              data-aos-delay={feature.delay}
            >
              <div className="feature-card__icon">
                <i className={feature.icon} aria-hidden="true"></i>
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
