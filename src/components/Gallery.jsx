import './Gallery.css'

import expanded3 from '../assets/expanded-3.avif'
import fourthImage from '../assets/fourth-image.webp'
import media101 from '../assets/media_101d0ff7b310bf5c7daf81f3a7168c315302ef94b.jpg'
import media1273 from '../assets/media_1273e5ffa574ba0e8a2f4000ef61060facffbcf8c.jpg'
import media127d from '../assets/media_127dcee35e19503ddbc6cd5b10c4c2eec7c8769cc.jpg'
import media1355 from '../assets/media_135539b2f2a718d0263d8ed18f59b3f4c280aeb82.jpg'
import media1479 from '../assets/media_1479a41f68a4743ac427875b886ee0c846239cbe2.jpg'
import media172a from '../assets/media_172a6c1cf9deaeaa281a27f3461f5d4538cdfd6f3.jpg'
import media1777 from '../assets/media_1777a0a70b9c762522fc5c4099f221e2f60a1b925.jpg'
import media17d3 from '../assets/media_17d39f8709207e9377cdd372b4373b57973ccf8b3.jpg'
import media1801 from '../assets/media_1801476069d7a4c33b2b9df1d1b90c1b4d6683c47.jpg'
import media184b from '../assets/media_184b66c258d83a5bad53e64d081fac3e0a23377f2.jpg'
import media18ef from '../assets/media_18efc9cbb9a771b4e7332ee7ee2a1a0f77c6a168d.jpg'
import media1abc from '../assets/media_1abc0879ac3a41ca7e2acdbac86c6ff5cada4d6a6.jpg'
import footerPhoto from '../assets/photo_2026-04-10_11-28-31.jpg'

const images = [
  { src: expanded3, alt: 'Showroom 1' },
  { src: fourthImage, alt: 'Showroom 2' },
  { src: media1abc, alt: 'Showroom 3' },
  { src: media17d3, alt: 'Showroom 4' },
  { src: media18ef, alt: 'Showroom 5' },
  { src: media101, alt: 'Showroom 6' },
  { src: media127d, alt: 'Showroom 7' },
  { src: media172a, alt: 'Showroom 8' },
  { src: media184b, alt: 'Showroom 9' },
  { src: media1273, alt: 'Showroom 10' },
  { src: media1479, alt: 'Showroom 11' },
  { src: media1777, alt: 'Showroom 12' },
  { src: media1355, alt: 'Showroom 13' },
  { src: media1801, alt: 'Showroom 14' },
  { src: footerPhoto, alt: 'Showroom 15' },
]

const Gallery = () => {
  return (
    <section className="showroom-section">
      <div className="container">
        <div className="showroom-header">
          <h2>Showroom</h2>
          <p className="sub">A curated selection of our latest work and vehicles.</p>
        </div>

        <div className="gallery-grid">
          {images.map((img) => (
            <figure className="gallery-item" key={img.src}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
              <figcaption className="caption">{img.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
