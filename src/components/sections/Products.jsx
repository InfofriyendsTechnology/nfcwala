function Products() {
  const products = [
    {
      name: 'Classic Black NFC Card',
      image: '/src/assets/card-classic-black.png',
      price: '999',
      originalPrice: '1299',
      features: [
        'Premium matte finish NFC card',
        'Wireless NFC chip technology',
        'Custom QR code & branding',
        'Free digital profile setup'
      ],
      delay: '100',
      featured: false
    },
    {
      name: 'Metallic Pro NFC Card',
      image: '/src/assets/card-metallic-pro.png',
      price: '1499',
      originalPrice: '1999',
      features: [
        'Brushed metal premium finish',
        'Advanced NFC chip with extended range',
        'Fully custom design & colors',
        'Premium digital profile with analytics',
        'Real-time analytics dashboard'
      ],
      delay: '200',
      featured: true
    },
    {
      name: 'Transparent Edge NFC Card',
      image: '/src/assets/card-transparent.png',
      price: '1299',
      originalPrice: '1699',
      features: [
        'Crystal clear transparent edges',
        'High-quality NFC chip technology',
        'LED accent lighting effect',
        'Premium gift packaging included'
      ],
      delay: '300',
      featured: false
    }
  ]

  return (
    <section className="products" id="products" aria-labelledby="products-title">
      <div className="products__container">
        <header className="products__header">
          <h2 className="products__title" id="products-title">Buy Premium NFC Business Cards Online - Best Prices India</h2>
          <p className="products__subtitle">
            Choose from our carefully crafted selection of NFC smart business cards. Metal, transparent, and classic designs available. 
            Order now with fast delivery across India.
          </p>
        </header>
        <div className="products__grid">
          {products.map((product, index) => (
            <article 
              key={index}
              className={`products__item product-card ${product.featured ? 'product-card--featured' : ''}`}
              data-aos="zoom-in" 
              data-aos-delay={product.delay}
            >
              {product.featured && (
                <div className="product-card__badge">
                  <span>Most Popular</span>
                </div>
              )}
              <div className="product-card__image">
                <img 
                  src={product.image} 
                  alt={`${product.name} - Premium NFC Business Card India with wireless chip technology and custom design`} 
                  loading="lazy"
                  width="400"
                  height="250"
                />
                <div className="product-card__overlay">
                  <button className="product-card__demo-btn btn btn--secondary">
                    <i className="fas fa-eye" aria-hidden="true"></i>
                    Quick View
                  </button>
                </div>
              </div>
              <div className="product-card__content">
                <h3 className="product-card__title">{product.name}</h3>
                <div className="product-card__price">
                  <span className="product-card__price-current">₹{product.price}</span>
                  <span className="product-card__price-original">₹{product.originalPrice}</span>
                </div>
                <ul className="product-card__features">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="product-card__feature">
                      <i className="fas fa-check" aria-hidden="true"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="product-card__cta btn btn--primary">
                  Order Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
