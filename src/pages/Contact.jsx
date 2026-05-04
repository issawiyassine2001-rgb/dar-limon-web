import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Calendar } from 'lucide-react';
import Button from '../components/Button';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', phone: '', date: '', message: '' });
  };

  return (
    <div className="contact-page page-transition">
      <header className="page-header text-center fade-in-up">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We're here to help you plan your perfect stay.</p>
        </div>
      </header>

      <section className="contact-section section-padding">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Form */}
            <div className="contact-form-container fade-in-up delay-100">
              <h2>Send us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    required 
                    placeholder="+123 456 7890"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="date">Preferred Visit Date</label>
                  <div className="date-input-wrapper">
                    <Calendar className="input-icon" size={20} />
                    <input 
                      type="date" 
                      id="date" 
                      name="date" 
                      value={formData.date} 
                      onChange={handleChange} 
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5" 
                    value={formData.message} 
                    onChange={handleChange} 
                    required 
                    placeholder="Tell us about your plans..."
                  ></textarea>
                </div>
                
                <Button type="submit" variant="primary">Send Request</Button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="contact-info-container fade-in-up delay-200">
              <div className="info-cards">
                <div className="info-card">
                  <div className="icon-wrapper small">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3>Call Us</h3>
                    <p>+212 600 000 000</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="icon-wrapper small">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3>Email Us</h3>
                    <p>hello@darlimon.com</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="icon-wrapper small">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3>Location</h3>
                    <p>Rural Area, near Agadir Airport, Morocco</p>
                  </div>
                </div>
              </div>

              <div className="direct-actions">
                <a href="https://wa.me/212600000000" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </a>
                <div className="booking-links">
                  <a href="#" className="btn-outline-small">Airbnb</a>
                  <a href="#" className="btn-outline-small">Booking.com</a>
                </div>
              </div>

              <div className="map-container">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110190.15582302324!2d-9.51034449830573!3d30.340055278786966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3c834a36f45af%3A0xf64f33b1e3dd20c4!2sAgadir%20Al-Massira%20International%20Airport!5e0!3m2!1sen!2sma!4v1700000000000!5m2!1sen!2sma" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dar Limon Location"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
