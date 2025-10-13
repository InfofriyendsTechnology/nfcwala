import { motion } from 'framer-motion'
import { slideUp, staggerContainer, staggerItem, viewport } from '../../utils/animations'

function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Choose Your Card',
      description: 'Select Social Media Card, Google Review Card, or Combo Pack based on your needs.',
      icon: 'fas fa-hand-pointer'
    },
    {
      number: '02',
      title: 'Place Your Order',
      description: 'Fill in your details and order via WhatsApp or Instagram with easy payment.',
      icon: 'fas fa-shopping-cart'
    },
    {
      number: '03',
      title: 'Receive Your Card',
      description: 'Get your custom NFC card delivered to your doorstep across India.',
      icon: 'fas fa-shipping-fast'
    },
    {
      number: '04',
      title: 'Tap & Share',
      description: 'Just tap your NFC card on any smartphone to instantly share your profile or collect reviews.',
      icon: 'fas fa-mobile-alt'
    }
  ]

  return (
    <section className="how-it-works" id="how-it-works" aria-labelledby="how-it-works-title">
      <div className="how-it-works__container">
        <motion.header 
          className="how-it-works__header"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={slideUp}
        >
          <h2 className="how-it-works__title" id="how-it-works-title">How It Works</h2>
          <p className="how-it-works__subtitle">
            Get started with your NFC card in 4 simple steps
          </p>
        </motion.header>
        <motion.div 
          className="how-it-works__grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="how-it-works__step"
              variants={staggerItem}
            >
              <div className="how-it-works__step-number">{step.number}</div>
              <div className="how-it-works__step-icon">
                <i className={step.icon} aria-hidden="true"></i>
              </div>
              <h3 className="how-it-works__step-title">{step.title}</h3>
              <p className="how-it-works__step-description">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
