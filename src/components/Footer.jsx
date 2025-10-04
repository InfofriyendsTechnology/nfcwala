function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__brand">
            <img src="/src/assets/logo.svg" alt="NFCWala" className="footer__logo" />
            <p className="footer__description">
              Transforming professional networking with premium NFC business cards and cutting-edge technology.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Follow us on Instagram">
                <i className="fab fa-instagram" aria-hidden="true"></i>
              </a>
              <a href="#" className="footer__social-link" aria-label="Follow us on LinkedIn">
                <i className="fab fa-linkedin" aria-hidden="true"></i>
              </a>
              <a href="#" className="footer__social-link" aria-label="Follow us on Twitter">
                <i className="fab fa-twitter" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          <nav className="footer__nav" aria-label="Footer navigation">
            <div className="footer__nav-section">
              <h3 className="footer__nav-title">Products</h3>
              <ul className="footer__nav-list">
                <li><a href="#" className="footer__nav-link">Classic Black</a></li>
                <li><a href="#" className="footer__nav-link">Metallic Pro</a></li>
                <li><a href="#" className="footer__nav-link">Transparent Edge</a></li>
                <li><a href="#" className="footer__nav-link">Custom Cards</a></li>
              </ul>
            </div>
            <div className="footer__nav-section">
              <h3 className="footer__nav-title">Support</h3>
              <ul className="footer__nav-list">
                <li><a href="#" className="footer__nav-link">Help Center</a></li>
                <li><a href="#" className="footer__nav-link">Setup Guide</a></li>
                <li><a href="#" className="footer__nav-link">FAQ</a></li>
                <li><a href="#" className="footer__nav-link">Contact Us</a></li>
              </ul>
            </div>
            <div className="footer__nav-section">
              <h3 className="footer__nav-title">Company</h3>
              <ul className="footer__nav-list">
                <li><a href="#" className="footer__nav-link">About Us</a></li>
                <li><a href="#" className="footer__nav-link">Privacy Policy</a></li>
                <li><a href="#" className="footer__nav-link">Terms of Service</a></li>
                <li><a href="#" className="footer__nav-link">Shipping Info</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; 2024 NFCWala. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <i className="fas fa-heart" aria-hidden="true"></i> in India
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
