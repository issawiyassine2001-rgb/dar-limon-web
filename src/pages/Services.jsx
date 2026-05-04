import Button from '../components/Button';
import './Services.css';
import mealImg from '../assets/images/traditional_meal.png';
import roomImg from '../assets/images/moroccan_room.png';
import harvestImg from '../assets/images/lemon_harvest.png';

export default function Services() {
  return (
    <div className="services page-transition">
      <header className="page-header">
        <div className="container text-center fade-in-up">
          <h1>Our Experiences</h1>
          <p>Immerse yourself in authentic Moroccan rural life.</p>
        </div>
      </header>

      <section className="service-section section-padding">
        <div className="container">
          <div className="service-content row-reverse">
            <div className="service-image fade-in-up">
              <img src={harvestImg} alt="Lemon picking experience" />
            </div>
            <div className="service-text fade-in-up delay-100">
              <h2>Agricultural Tours</h2>
              <p>Discover the secrets of traditional Moroccan farming. Join us for a guided walk through our lush lemon orchards and organic gardens.</p>
              <ul>
                <li>Guided farm visits with local experts</li>
                <li>Seasonal lemon picking experience</li>
                <li>Learn about traditional irrigation and farming methods</li>
              </ul>
              <Button to="/contact" variant="primary">Book This Experience</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="service-section section-padding bg-light">
        <div className="container">
          <div className="service-content">
            <div className="service-image fade-in-up">
              <img src={mealImg} alt="Traditional Moroccan breakfast" />
            </div>
            <div className="service-text fade-in-up delay-100">
              <h2>Hospitality & Meals</h2>
              <p>Taste the authentic flavors of Morocco. Our meals are prepared with love using fresh ingredients from our farm and local markets.</p>
              <ul>
                <li>Traditional Moroccan breakfast with fresh mint tea</li>
                <li>Homemade tagines served in our peaceful garden setting</li>
                <li>Afternoon tea experience under the lemon trees</li>
              </ul>
              <Button to="/contact" variant="primary">Reserve a Table</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="service-section section-padding">
        <div className="container">
          <div className="service-content row-reverse">
            <div className="service-image fade-in-up">
              <img src={roomImg} alt="Traditional Moroccan guest room" />
            </div>
            <div className="service-text fade-in-up delay-100">
              <h2>Homestay</h2>
              <p>Extend your experience by staying in our beautifully decorated traditional rooms. Wake up to the sound of birds and the fresh scent of nature.</p>
              <ul>
                <li>Authentic Moroccan decor and architecture</li>
                <li>Calm rural environment away from the city noise</li>
                <li>Full board options available for a complete retreat</li>
              </ul>
              <Button to="/contact" variant="primary">Book a Room</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
