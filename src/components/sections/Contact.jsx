import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: '',
    quantity: '1',
    message: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.product) {
      newErrors.product = 'Please select a product'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
    } else {
      // Form is valid, handle submission
      console.log('Form submitted:', formData)
      alert('Thank you! We will contact you soon.')
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        product: '',
        quantity: '1',
        message: ''
      })
    }
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__container">
        <div className="contact__content">
          <div className="contact__info">
            <header className="contact__header">
              <h2 className="contact__title" id="contact-title">Ready to Transform Your Networking?</h2>
              <p className="contact__subtitle">
                Get in touch with us to place your order or ask any questions. We're here to help you make meaningful connections.
              </p>
            </header>
            <div className="contact__details">
              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <i className="fas fa-phone" aria-hidden="true"></i>
                </div>
                <div className="contact__detail-content">
                  <h3 className="contact__detail-title">Call Us</h3>
                  <p className="contact__detail-text">+91 98765 43210</p>
                </div>
              </div>
              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <i className="fas fa-envelope" aria-hidden="true"></i>
                </div>
                <div className="contact__detail-content">
                  <h3 className="contact__detail-title">Email Us</h3>
                  <p className="contact__detail-text">hello@nfcwala.com</p>
                </div>
              </div>
              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <i className="fas fa-clock" aria-hidden="true"></i>
                </div>
                <div className="contact__detail-content">
                  <h3 className="contact__detail-title">Business Hours</h3>
                  <p className="contact__detail-text">Mon - Sat: 9AM - 6PM</p>
                </div>
              </div>
            </div>
          </div>
          <form className="contact__form" id="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact__form-group">
              <label htmlFor="name" className="contact__form-label">Full Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                className="contact__form-input"
                value={formData.name}
                onChange={handleChange}
                required 
                aria-describedby="name-error"
              />
              {errors.name && (
                <div className="contact__form-error" id="name-error" role="alert">{errors.name}</div>
              )}
            </div>
            <div className="contact__form-group">
              <label htmlFor="email" className="contact__form-label">Email Address *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                className="contact__form-input"
                value={formData.email}
                onChange={handleChange}
                required 
                aria-describedby="email-error"
              />
              {errors.email && (
                <div className="contact__form-error" id="email-error" role="alert">{errors.email}</div>
              )}
            </div>
            <div className="contact__form-group">
              <label htmlFor="phone" className="contact__form-label">Phone Number</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                className="contact__form-input"
                value={formData.phone}
                onChange={handleChange}
                aria-describedby="phone-error"
              />
            </div>
            <div className="contact__form-group">
              <label htmlFor="product" className="contact__form-label">Product Interest *</label>
              <select 
                id="product" 
                name="product" 
                className="contact__form-select"
                value={formData.product}
                onChange={handleChange}
                required 
                aria-describedby="product-error"
              >
                <option value="">Select a product</option>
                <option value="classic-black">Classic Black - ₹999</option>
                <option value="metallic-pro">Metallic Pro - ₹1499</option>
                <option value="transparent-edge">Transparent Edge - ₹1299</option>
                <option value="custom">Custom Solution</option>
              </select>
              {errors.product && (
                <div className="contact__form-error" id="product-error" role="alert">{errors.product}</div>
              )}
            </div>
            <div className="contact__form-group">
              <label htmlFor="quantity" className="contact__form-label">Quantity</label>
              <input 
                type="number" 
                id="quantity" 
                name="quantity" 
                className="contact__form-input" 
                min="1" 
                max="100"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>
            <div className="contact__form-group contact__form-group--full">
              <label htmlFor="message" className="contact__form-label">Message</label>
              <textarea 
                id="message" 
                name="message" 
                className="contact__form-textarea" 
                rows="5" 
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="contact__form-actions">
              <button type="submit" className="contact__form-submit btn btn--primary btn--large">
                <i className="fas fa-paper-plane" aria-hidden="true"></i>
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
