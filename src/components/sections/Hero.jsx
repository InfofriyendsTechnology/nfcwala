function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__text">
            <h1 className="hero__title" id="hero-title">
              The Future of 
              <span className="hero__title-accent"> Networking</span>
              {' '}is Here
            </h1>
            <p className="hero__subtitle">
              Transform your professional connections with premium NFC business cards. 
              Share your contact details, portfolio, and social media instantly with just a tap.
            </p>
            <div className="hero__actions">
              <a href="#contact" className="btn btn--primary btn--large">
                <i className="fas fa-rocket" aria-hidden="true"></i>
                Get Started
              </a>
              <a href="#products" className="btn btn--secondary btn--large">
                <i className="fas fa-play" aria-hidden="true"></i>
                View Demo
              </a>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-number">10K+</span>
                <span className="hero__stat-label">Happy Customers</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-number">99.9%</span>
                <span className="hero__stat-label">Uptime</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-number">24/7</span>
                <span className="hero__stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__card-container" data-parallax="0.3">
              <img src="/src/assets/nfc-card-mockup.png" alt="Premium NFC business card with sleek black design" className="hero__card" />
              <div className="hero__glow" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero__background" aria-hidden="true"></div>
    </section>
  )
}

export default Hero
