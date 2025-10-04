import { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className="header" role="banner">
      <nav className="header__nav" role="navigation" aria-label="Main navigation">
        <div className="header__container">
          {/* Logo */}
          <div className="header__logo">
            <Link to="/" className="header__logo-link" aria-label="NFCWala Home">
              <img src="/src/assets/logo.svg" alt="NFCWala" className="header__logo-img" />
              <span className="header__logo-text">NFCWala</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <ul className="header__menu" role="menubar">
            <li className="header__menu-item" role="none">
              <a href="#features" className="header__menu-link" role="menuitem">Features</a>
            </li>
            <li className="header__menu-item" role="none">
              <a href="#products" className="header__menu-link" role="menuitem">Products</a>
            </li>
            <li className="header__menu-item" role="none">
              <a href="#testimonials" className="header__menu-link" role="menuitem">Reviews</a>
            </li>
            <li className="header__menu-item" role="none">
              <a href="#pricing" className="header__menu-link" role="menuitem">Pricing</a>
            </li>
            <li className="header__menu-item" role="none">
              <a href="#contact" className="header__menu-link" role="menuitem">Contact</a>
            </li>
          </ul>

          {/* CTA Button */}
          <div className="header__cta">
            <a href="#contact" className="header__cta-btn btn btn--primary" aria-describedby="cta-desc">
              Order Now
            </a>
            <span id="cta-desc" className="visually-hidden">Navigate to order form</span>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="header__mobile-toggle" 
            aria-expanded={mobileMenuOpen} 
            aria-controls="mobile-menu" 
            aria-label="Toggle mobile menu"
            onClick={toggleMobileMenu}
          >
            <span className="header__mobile-toggle-line"></span>
            <span className="header__mobile-toggle-line"></span>
            <span className="header__mobile-toggle-line"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className="header__mobile-menu" 
          id="mobile-menu" 
          aria-hidden={!mobileMenuOpen}
          style={{ display: mobileMenuOpen ? 'block' : 'none' }}
        >
          <ul className="header__mobile-menu-list">
            <li><a href="#features" className="header__mobile-menu-link" onClick={closeMobileMenu}>Features</a></li>
            <li><a href="#products" className="header__mobile-menu-link" onClick={closeMobileMenu}>Products</a></li>
            <li><a href="#testimonials" className="header__mobile-menu-link" onClick={closeMobileMenu}>Reviews</a></li>
            <li><a href="#pricing" className="header__mobile-menu-link" onClick={closeMobileMenu}>Pricing</a></li>
            <li><a href="#contact" className="header__mobile-menu-link" onClick={closeMobileMenu}>Contact</a></li>
          </ul>
          <div className="header__mobile-cta">
            <a href="#contact" className="btn btn--primary" onClick={closeMobileMenu}>Order Now</a>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
