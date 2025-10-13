import { motion } from 'framer-motion'
import { slideUp, staggerContainer, staggerItem, viewport } from '../../utils/animations'

function Features() {
  const features = [
    {
      icon: 'fas fa-zap',
      title: 'Instant NFC Contact Sharing',
      description: 'Share all your contact information instantly with a simple tap using wireless NFC technology. No apps required, works with all smartphones.'
    },
    {
      icon: 'fas fa-star',
      title: 'Google Review Collection',
      description: 'Collect Google reviews with a single tap. Fast and easy way to grow your business reputation.',
      featured: true
    },
    {
      icon: 'fas fa-magic',
      title: 'Custom Design Cards',
      description: 'Get custom designed NFC cards tailored to your specific requirements and branding needs.'
    }
  ]

  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <div className="features__container">
        <motion.header 
          className="features__header"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={slideUp}
        >
          <h2 className="features__title" id="features-title">Why Choose Us?</h2>
          <p className="features__subtitle">
            Transform your networking with smart NFC cards. Simple, professional, and effective digital business solutions.
          </p>
        </motion.header>
        <motion.div 
          className="features__grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          {features.map((feature, index) => (
            <motion.article 
              key={index} 
              className={`features__item feature-card ${feature.featured ? 'feature-card--featured' : ''}`}
              variants={staggerItem}
            >
              <div className="feature-card__icon">
                <i className={feature.icon} aria-hidden="true"></i>
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
