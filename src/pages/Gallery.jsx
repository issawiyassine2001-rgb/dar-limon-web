import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import './Gallery.css';
import heroBg from '../assets/images/hero_background.png';
import mealImg from '../assets/images/traditional_meal.png';
import roomImg from '../assets/images/moroccan_room.png';
import harvestImg from '../assets/images/lemon_harvest.png';

const galleryData = [
  { id: 1, src: heroBg, category: 'Nature', alt: 'Farm Landscape' },
  { id: 2, src: mealImg, category: 'Food', alt: 'Traditional Moroccan Breakfast' },
  { id: 3, src: roomImg, category: 'Seating', alt: 'Moroccan Guest Room' },
  { id: 4, src: harvestImg, category: 'Nature', alt: 'Lemon Harvest' },
];

const categories = ['All', 'Nature', 'Food', 'Seating'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filteredImages = filter === 'All' 
    ? galleryData 
    : galleryData.filter(img => img.category === filter);

  return (
    <div className="gallery-page page-transition">
      <header className="page-header text-center fade-in-up">
        <div className="container">
          <h1>Gallery</h1>
          <p>A glimpse into the beauty of Dar Limon.</p>
        </div>
      </header>

      <section className="gallery-section section-padding">
        <div className="container">
          <div className="gallery-filters fade-in-up delay-100">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredImages.map((img, index) => (
              <div 
                key={img.id} 
                className={`gallery-item fade-in-up delay-${(index % 3 + 1) * 100}`}
                onClick={() => setLightboxImg(img)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <div className="gallery-overlay">
                  <ZoomIn size={32} />
                  <span>{img.alt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="lightbox active" onClick={() => setLightboxImg(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImg(null)}>
            <X size={32} />
          </button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={lightboxImg.src} alt={lightboxImg.alt} />
            <p className="lightbox-caption">{lightboxImg.alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
