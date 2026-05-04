import { Leaf, Utensils, Home as HomeIcon } from 'lucide-react';
import Button from '../components/Button';
import './Home.css';
import heroBg from '../assets/images/hero_background.png';
import mealImg from '../assets/images/traditional_meal.png';
import roomImg from '../assets/images/moroccan_room.png';
import harvestImg from '../assets/images/lemon_harvest.png';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section 
        className="hero" 
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${heroBg})` }}
      >
        <div className="hero-content fade-in-up">
          <h1>Discover the charm of nature and authentic Moroccan hospitality</h1>
          <p>Experience the calm of the countryside at Dar Limon.</p>
          <div className="hero-actions">
            <Button to="/services" variant="primary">Explore Experience</Button>
            <Button to="/contact" variant="secondary">Book Your Visit</Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about section-padding">
        <div className="container">
          <div className="about-content fade-in-up delay-100">
            <h2 className="section-title">Welcome to Dar Limon</h2>
            <p className="section-subtitle">
              An agro-tourism experience located near Agadir Airport, offering visitors a peaceful escape into nature, traditional food, and authentic rural Moroccan life.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights section-padding bg-light">
        <div className="container">
          <div className="highlights-grid">
            <div className="highlight-card fade-in-up delay-100">
              <div className="icon-wrapper">
                <Leaf size={32} />
              </div>
              <h3>Nature & Peace</h3>
              <p>Stroll through our lemon orchards and reconnect with the serene environment.</p>
            </div>
            
            <div className="highlight-card fade-in-up delay-200">
              <div className="icon-wrapper">
                <Utensils size={32} />
              </div>
              <h3>Traditional Meals</h3>
              <p>Savor authentic homemade Moroccan cuisine prepared with farm-fresh ingredients.</p>
            </div>
            
            <div className="highlight-card fade-in-up delay-300">
              <div className="icon-wrapper">
                <HomeIcon size={32} />
              </div>
              <h3>Authentic Stay</h3>
              <p>Experience the warmth of rural hospitality in our traditional Moroccan guest rooms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Preview Section */}
      <section className="preview section-padding">
        <div className="container">
          <h2 className="section-title text-center">A Glimpse of the Experience</h2>
          <div className="preview-grid">
            <div className="preview-item">
              <img src={mealImg} alt="Traditional Moroccan Breakfast" />
              <div className="preview-overlay">
                <h3>Gastronomy</h3>
              </div>
            </div>
            <div className="preview-item">
              <img src={harvestImg} alt="Lemon Harvesting" />
              <div className="preview-overlay">
                <h3>Agro-Tours</h3>
              </div>
            </div>
            <div className="preview-item">
              <img src={roomImg} alt="Moroccan Room" />
              <div className="preview-overlay">
                <h3>Rest & Relax</h3>
              </div>
            </div>
          </div>
          <div className="preview-action text-center fade-in-up">
            <Button to="/services" variant="outline">Discover All Services</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section-padding">
        <div className="container text-center fade-in-up">
          <h2>Ready to experience the tranquility?</h2>
          <p>Book your visit or stay with us today.</p>
          <Button to="/contact" variant="primary">Plan Your Visit</Button>
        </div>
      </section>
    </div>
  );
}
