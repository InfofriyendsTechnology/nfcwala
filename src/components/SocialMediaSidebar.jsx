import { useState, useEffect } from 'react'
import facebookImg from '../assets/facebook.png'
import instaImg from '../assets/insta.png'
import whatsappImg from '../assets/whatsapp.png'
import linkdinImg from '../assets/linkdin.png'
import youtubeImg from '../assets/youtube.png'
import snapchatImg from '../assets/snapchat.png'
import googleImg from '../assets/google.png'

function SocialMediaSidebar() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const socialMediaImages = [
    { src: facebookImg, alt: 'Facebook' },
    { src: instaImg, alt: 'Instagram' },
    { src: whatsappImg, alt: 'WhatsApp' },
    { src: linkdinImg, alt: 'LinkedIn' },
    { src: youtubeImg, alt: 'YouTube' },
    { src: snapchatImg, alt: 'Snapchat' },
    { src: googleImg, alt: 'Google' }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % socialMediaImages.length)
    }, 2500) // Change image every 2.5 seconds

    return () => clearInterval(interval)
  }, [socialMediaImages.length])

  return (
    <div className="social-sidebar">
      <div className="social-sidebar__container">
        {socialMediaImages.map((image, index) => (
          <div
            key={index}
            className={`social-sidebar__slide ${
              index === currentIndex ? 'social-sidebar__slide--active' : ''
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="social-sidebar__image"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default SocialMediaSidebar
