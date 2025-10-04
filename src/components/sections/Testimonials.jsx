import { useState } from 'react'

function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      rating: 5,
      quote: "NFCWala transformed how I network at events. The instant connection feature is incredible, and the card quality is premium. Highly recommended!",
      name: "Rajesh Kumar",
      title: "CEO, TechVentures",
      avatar: "/src/assets/testimonial-1.jpg"
    },
    {
      rating: 5,
      quote: "The metallic pro card is absolutely stunning! The customization options and analytics dashboard give me insights I never had before.",
      name: "Priya Sharma",
      title: "Marketing Director",
      avatar: "/src/assets/testimonial-2.jpg"
    },
    {
      rating: 5,
      quote: "Finally, a business card that matches my tech-forward approach. The transparent edge model is a conversation starter every time!",
      name: "Arjun Patel",
      title: "Startup Founder",
      avatar: "/src/assets/testimonial-3.jpg"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <section className="testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="testimonials__container">
        <header className="testimonials__header">
          <h2 className="testimonials__title" id="testimonials-title">What Our Customers Say</h2>
          <p className="testimonials__subtitle">
            Join thousands of professionals who trust NFCWala for their networking needs
          </p>
        </header>
        <div className="testimonials__slider" data-slider="testimonials">
          <div className="testimonials__track" id="testimonials-track">
            {testimonials.map((testimonial, index) => (
              <article 
                key={index}
                className="testimonials__item testimonial-card" 
                data-slide={index + 1}
                style={{ display: currentSlide === index ? 'block' : 'none' }}
              >
                <div className="testimonial-card__rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star" aria-hidden="true"></i>
                  ))}
                </div>
                <blockquote className="testimonial-card__quote">
                  "{testimonial.quote}"
                </blockquote>
                <footer className="testimonial-card__author">
                  <img src={testimonial.avatar} alt="" className="testimonial-card__avatar" />
                  <div className="testimonial-card__author-info">
                    <cite className="testimonial-card__name">{testimonial.name}</cite>
                    <span className="testimonial-card__title">{testimonial.title}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
          <div className="testimonials__controls">
            <button 
              className="testimonials__control testimonials__control--prev" 
              aria-label="Previous testimonial"
              onClick={prevSlide}
            >
              <i className="fas fa-chevron-left" aria-hidden="true"></i>
            </button>
            <div className="testimonials__dots" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, index) => (
                <button 
                  key={index}
                  className={`testimonials__dot ${currentSlide === index ? 'testimonials__dot--active' : ''}`}
                  role="tab" 
                  aria-selected={currentSlide === index}
                  aria-label={`Testimonial ${index + 1}`}
                  onClick={() => goToSlide(index)}
                ></button>
              ))}
            </div>
            <button 
              className="testimonials__control testimonials__control--next" 
              aria-label="Next testimonial"
              onClick={nextSlide}
            >
              <i className="fas fa-chevron-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
