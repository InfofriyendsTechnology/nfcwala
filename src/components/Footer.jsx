import logo from '../assets/logo.svg'

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__brand">
            <img src={logo} alt="NFCWala" className="footer__logo" />
            <p className="footer__description">
              Transforming professional networking with premium NFC business cards and cutting-edge technology.
            </p>
            <div className="footer__social">
              <a href="https://wa.me/918553535342" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Contact us on WhatsApp">
                <i className="fab fa-whatsapp" aria-hidden="true"></i>
              </a>
              <a href="https://www.instagram.com/nfcwala" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Follow us on Instagram">
                <i className="fab fa-instagram" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <nav className="footer__nav" aria-label="Footer navigation">
            <div className="footer__nav-section">
              <h3 className="footer__nav-title">Products</h3>
              <ul className="footer__nav-list">
                <li><a href="#pricing" className="footer__nav-link">Social Media Card</a></li>
                <li><a href="#pricing" className="footer__nav-link">Google Review Card</a></li>
                <li><a href="#pricing" className="footer__nav-link">Combo Pack</a></li>
              </ul>
            </div>
            <div className="footer__nav-section">
              <h3 className="footer__nav-title">Quick Links</h3>
              <ul className="footer__nav-list">
                <li><a href="#hero" className="footer__nav-link">Home</a></li>
                <li><a href="#features" className="footer__nav-link">Features</a></li>
                <li><a href="#pricing" className="footer__nav-link">Pricing</a></li>
                <li><a href="#contact" className="footer__nav-link">Contact</a></li>
              </ul>
            </div>
            <div className="footer__nav-section">
              <h3 className="footer__nav-title">Contact</h3>
              <ul className="footer__nav-list">
                <li><a href="https://wa.me/918553535342" target="_blank" rel="noopener noreferrer" className="footer__nav-link">WhatsApp</a></li>
                <li><a href="https://www.instagram.com/nfcwala" target="_blank" rel="noopener noreferrer" className="footer__nav-link">Instagram</a></li>
                <li><a href="tel:+918553535342" className="footer__nav-link">+91 8553535342</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; 2025 NFCWALA. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <i className="fas fa-heart" aria-hidden="true"></i> by Infofriyends Technology
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
