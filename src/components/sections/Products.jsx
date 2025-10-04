function Products() {
  const products = [
    {
      name: 'Classic Black',
      image: '/src/assets/card-classic-black.png',
      price: '999',
      originalPrice: '1299',
      features: [
        'Premium matte finish',
        'Wireless NFC chip',
        'Custom QR code',
        'Free digital profile'
      ],
      delay: '100',
      featured: false
    },
    {
      name: 'Metallic Pro',
      image: '/src/assets/card-metallic-pro.png',
      price: '1499',
      originalPrice: '1999',
      features: [
        'Brushed metal finish',
        'Advanced NFC chip',
        'Custom design & colors',
        'Premium digital profile',
        'Analytics dashboard'
      ],
      delay: '200',
      featured: true
    },
    {
      name: 'Transparent Edge',
      image: '/src/assets/card-transparent.png',
      price: '1299',
      originalPrice: '1699',
      features: [
        'Crystal clear edges',
        'High-quality NFC chip',
        'LED accent lighting',
        'Premium packaging'
      ],
      delay: '300',
      featured: false
    }
  ]

  return (
    <section className="products" id="products" aria-labelledby="products-title">
      <div className="products__container">
        <header className="products__header">
          <h2 className="products__title" id="products-title">Our Premium Collection</h2>
          <p className="products__subtitle">
            Choose from our carefully crafted selection of NFC business cards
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
                <img src={product.image} alt={`${product.name} NFC Card`} loading="lazy" />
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
