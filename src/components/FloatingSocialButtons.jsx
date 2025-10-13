function FloatingSocialButtons() {
  return (
    <div className="floating-social">
      <a 
        href="https://wa.me/918553535342?text=Hi, I'm interested in NFC cards" 
        target="_blank" 
        rel="noopener noreferrer"
        className="floating-social__button floating-social__button--whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp" aria-hidden="true"></i>
      </a>
      <a 
        href="https://www.instagram.com/nfcwala" 
        target="_blank" 
        rel="noopener noreferrer"
        className="floating-social__button floating-social__button--instagram"
        aria-label="Follow on Instagram"
      >
        <i className="fab fa-instagram" aria-hidden="true"></i>
      </a>
    </div>
  )
}

export default FloatingSocialButtons
