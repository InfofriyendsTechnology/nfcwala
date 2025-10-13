import { useState } from 'react'
import { motion } from 'framer-motion'
import OrderModal from '../OrderModal'
import { slideUp, staggerContainer, staggerItem, viewport } from '../../utils/animations'

function Pricing() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)

  const handleOrderClick = (plan) => {
    setSelectedPlan(plan)
    setModalOpen(true)
  }

  const pricingPlans = [
    {
      name: 'Social Media Card',
      price: '399',
      originalPrice: '449',
      period: 'one-time',
      description: 'Perfect for social media sharing',
      features: [
        { text: 'Share your profiles in one tap', included: true },
        { text: 'Tap to connect instantly', included: true },
        { text: 'Your own design & logo', included: true },
        { text: 'Easy to use anytime', included: true }
      ],
      cta: 'Order Now',
      featured: false
    },
    {
      name: 'AI Google Review Card',
      price: '1799',
      originalPrice: '2299',
      period: 'one-time',
      description: 'Boost your business ratings',
      features: [
        { text: 'Get reviews in one tap', included: true },
        { text: 'Easy feedback system', included: true },
        { text: 'AI smart review feature', included: true },
        { text: 'Quick support', included: true }
      ],
      cta: 'Order Now',
      featured: true,
      special: true // Add a flag to identify this card for special styling
    },
    {
      name: 'Combo Pack',
      price: '2299',
      originalPrice: '2699',
      period: 'one-time',
      description: 'Best value - Both cards included',
      features: [
        { text: 'Both cards included', included: true },
        { text: 'Fully customizable', included: true },
        { text: 'Premium packaging', included: true },
        { text: 'Priority support', included: true }
      ],
      cta: 'Order Now',
      featured: false
    }
  ]

  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="pricing__container">
        <motion.header
          className="pricing__header"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={slideUp}
        >
          <h2 className="pricing__title" id="pricing-title">Simple, Transparent Pricing</h2>
          <p className="pricing__subtitle">
            Choose the perfect plan for your networking needs. No hidden fees, no surprises.
          </p>
        </motion.header>
        <motion.div
          className="pricing__grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          {pricingPlans.map((plan, index) => (
            <motion.article 
              key={index}
              className={`pricing__item pricing-card ${plan.featured ? 'pricing-card--featured' : ''} ${plan.special ? 'pricing-card--special' : ''}`}
              variants={staggerItem}
            >
              {(plan.featured || plan.special) && (
                <div className="pricing-card__badge">
                  <span>{plan.special ? 'AI Powered' : 'Most Popular'}</span>
                </div>
              )}
              <header className="pricing-card__header">
                <h3 className="pricing-card__name">
                  {plan.special ? (
                    <>
                      <i className="fas fa-robot" style={{ marginRight: '8px' }}></i>
                      {plan.name}
                    </>
                  ) : (
                    plan.name
                  )}
                </h3>
                <div className="pricing-card__price">
                  {plan.originalPrice && (
                    <span className="pricing-card__original-price">₹{plan.originalPrice}</span>
                  )}
                  <div className="pricing-card__current-price">
                    <span className="pricing-card__currency">₹</span>
                    <span className="pricing-card__amount">{plan.price}</span>
                  </div>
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
                <button
                  onClick={() => handleOrderClick(plan)}
                  className={`pricing-card__cta btn ${plan.featured ? 'btn--primary' : 'btn--secondary'}`}
                >
                  {plan.cta}
                </button>
              </footer>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <OrderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={selectedPlan?.name}
        price={selectedPlan?.price}
      />
    </section>
  )
}

export default Pricing