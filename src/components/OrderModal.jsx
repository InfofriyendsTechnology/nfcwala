import { useState } from 'react'

function OrderModal({ isOpen, onClose, productName, price }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleWhatsApp = (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.name || !formData.phone) {
      alert('Please fill all fields')
      return
    }
    
    // Create WhatsApp message
    const message = `Hi, I want to order *${productName}* (₹${price})%0A%0AName: ${formData.name}%0APhone: ${formData.phone}`
    const whatsappUrl = `https://wa.me/918553535342?text=${message}`
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank')
    
    // Close modal and reset form
    onClose()
    setFormData({ name: '', phone: '' })
  }

  const handleInstagram = (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.name || !formData.phone) {
      alert('Please fill all fields')
      return
    }
    
    // Copy order details to clipboard
    const orderDetails = `Order: ${productName} (₹${price})\nName: ${formData.name}\nPhone: ${formData.phone}`
    navigator.clipboard.writeText(orderDetails)
    
    // Open Instagram
    window.open('https://www.instagram.com/nfcwala', '_blank')
    
    // Alert user
    alert('Order details copied! Please paste in Instagram DM.')
    
    // Close modal and reset form
    onClose()
    setFormData({ name: '', phone: '' })
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close modal">
          <i className="fas fa-times"></i>
        </button>
        
        <div className="modal__header">
          <h3 className="modal__title">Order {productName}</h3>
          <p className="modal__price">₹{price}</p>
        </div>

        <form className="modal__form">
          <div className="modal__form-group">
            <label htmlFor="name" className="modal__label">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="modal__input"
            />
          </div>

          <div className="modal__form-group">
            <label htmlFor="phone" className="modal__label">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              required
              className="modal__input"
            />
          </div>

          <div className="modal__buttons">
            <button type="button" onClick={handleWhatsApp} className="modal__submit btn btn--primary">
              <i className="fab fa-whatsapp"></i>
              WhatsApp
            </button>
            <button type="button" onClick={handleInstagram} className="modal__submit btn btn--secondary">
              <i className="fab fa-instagram"></i>
              Instagram
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default OrderModal
