import { motion } from 'framer-motion'
import SocialMediaSidebar from '../SocialMediaSidebar'
import { slideUp, slideInLeft, slideInRight, staggerContainer, staggerItem } from '../../utils/animations'

function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__container">
        <motion.div 
          className="hero__content"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="hero__text">
            <motion.h1 
              className="hero__title" 
              id="hero-title"
              variants={slideUp}
            >
              The Future of 
              <span className="hero__title-accent"> Digital Networking</span>
            </motion.h1>
            <motion.p 
              className="hero__subtitle"
              variants={slideUp}
            >
              Share everything instantly with just a tap. Premium NFC business cards for modern professionals.
            </motion.p>
            <motion.div 
              className="hero__actions"
              variants={slideUp}
            >
              <a href="#pricing" className="btn btn--primary btn--large">
                <i className="fas fa-rocket" aria-hidden="true"></i>
                Get Started
              </a>
            </motion.div>
          </div>
          <motion.div 
            className="hero__visual"
            variants={slideInRight}
          >
            <SocialMediaSidebar />
          </motion.div>
        </motion.div>
      </div>
      <div className="hero__background" aria-hidden="true"></div>
    </section>
  )
}

export default Hero
