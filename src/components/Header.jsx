import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className={`header ${mobileMenuOpen ? 'menu-open' : ''}`} role="banner">
      <nav className="header__nav" role="navigation" aria-label="Main navigation">
        <div className="header__container">
          {/* Logo */}
          <div className="header__logo">
            <Link to="/" className="header__logo-link" aria-label="NFCWala Home">
              <img src={logo} alt="NFCWala" className="header__logo-img" />
              <span className="header__logo-text">NFCWala</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <ul className="header__menu" role="menubar">
            <li className="header__menu-item" role="none">
              <a href="#features" className="header__menu-link" role="menuitem">Features</a>
            </li>
            <li className="header__menu-item" role="none">
              <a href="#how-it-works" className="header__menu-link" role="menuitem">How It Works</a>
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
          className={`header__mobile-menu ${mobileMenuOpen ? 'is-open' : ''}`}
          id="mobile-menu" 
          aria-hidden={!mobileMenuOpen}
        >
          <button 
            className="header__mobile-close" 
            onClick={closeMobileMenu}
            aria-label="Close mobile menu"
            style={{ display: 'flex', color: 'white' }}
          >
            <i className="fas fa-times" style={{ color: 'white' }}></i>
          </button>
          <ul className="header__mobile-menu-list">
            <li><a href="#features" className="header__mobile-menu-link" onClick={closeMobileMenu}>Features</a></li>
            <li><a href="#how-it-works" className="header__mobile-menu-link" onClick={closeMobileMenu}>How It Works</a></li>
            <li><a href="#pricing" className="header__mobile-menu-link" onClick={closeMobileMenu}>Pricing</a></li>
            <li><a href="#contact" className="header__mobile-menu-link" onClick={closeMobileMenu}>Contact</a></li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Header
