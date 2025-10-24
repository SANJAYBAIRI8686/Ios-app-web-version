import React, { useState } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">🥘</span>
            <span className="logo-text">PantryPal</span>
          </div>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={() => scrollToSection('home')} className="nav-link">Home</a>
            <a href="#features" onClick={() => scrollToSection('features')} className="nav-link">Features</a>
            <a href="#how-it-works" onClick={() => scrollToSection('how-it-works')} className="nav-link">How It Works</a>
            <a href="#download" onClick={() => scrollToSection('download')} className="nav-link">Download</a>
          </div>
          
          <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Smart Kitchen Inventory
              <span className="highlight"> Made Simple</span>
            </h1>
            <p className="hero-subtitle">
              Reduce food waste, save money, and discover delicious recipes with PantryPal. 
              Your intelligent kitchen companion that tracks expiration dates and suggests 
              meals based on what you already have.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection('download')}>
                Download for iOS
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('features')}>
                Learn More
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="phone-mockup">
              <div className="phone-screen">
                {/* Camera Array */}
                <div className="camera-array">
                  <div className="camera-lens large"></div>
                  <div className="camera-lens medium"></div>
                  <div className="camera-lens small"></div>
                </div>
                
                <div className="app-preview">
                  <div className="app-header">
                    <span>🥘</span>
                    <span>PantryPal</span>
                  </div>
                  <div className="inventory-item expiring-soon">
                    <span>🥛 Milk</span>
                    <span className="expiry">Expires in 2 days</span>
                  </div>
                  <div className="inventory-item">
                    <span>🍎 Apples</span>
                    <span className="expiry">Expires in 5 days</span>
                  </div>
                  <div className="inventory-item">
                    <span>🥖 Bread</span>
                    <span className="expiry">Expires in 1 week</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2>Powerful Features</h2>
            <p>Everything you need to manage your kitchen like a pro</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Smart Inventory</h3>
              <p>Organize food items by location (Pantry, Fridge, Freezer) with barcode scanning and manual entry options.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <h3>Expiration Tracking</h3>
              <p>Never waste food again with intelligent alerts and color-coded expiration dates.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🍳</div>
              <h3>Recipe Finder</h3>
              <p>Discover delicious recipes based on ingredients you already have, especially those nearing expiration.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Shopping List</h3>
              <p>Automatically generate shopping lists when items run out, organized by category for easy shopping.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Smart Notifications</h3>
              <p>Get timely push notifications about food expiring soon, helping you plan meals efficiently.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Analytics</h3>
              <p>Track your food waste reduction and savings over time with detailed insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>How PantryPal Works</h2>
            <p>Three simple steps to transform your kitchen management</p>
          </div>
          
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Add Your Food</h3>
                <p>Scan barcodes or manually enter items. Set expiration dates and quantities for each food item.</p>
                <div className="step-visual">
                  <div className="barcode-scan">📱</div>
                  <div className="arrow">→</div>
                  <div className="food-item">🥛 Milk</div>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Track & Monitor</h3>
                <p>PantryPal automatically tracks expiration dates and sends you smart notifications about food expiring soon.</p>
                <div className="step-visual">
                  <div className="expiry-alert">⚠️</div>
                  <div className="arrow">→</div>
                  <div className="notification">"Milk expires in 2 days!"</div>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Discover Recipes</h3>
                <p>Find delicious recipes using ingredients you have, reducing waste and saving money on groceries.</p>
                <div className="step-visual">
                  <div className="ingredients">🥛🍎🥖</div>
                  <div className="arrow">→</div>
                  <div className="recipe">French Toast Recipe</div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Section */}
          <div className="video-section">
            <h3>See PantryPal in Action</h3>
            <p>Watch how easy it is to manage your kitchen inventory</p>
            <div className="video-container">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="feature-video"
                controls
              >
                <source src="/background-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">💰</div>
              <h3>Save Money</h3>
              <p>Reduce food waste and unnecessary grocery purchases by using what you already have.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">🌱</div>
              <h3>Help the Environment</h3>
              <p>Minimize food waste and contribute to a more sustainable future.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">⏱️</div>
              <h3>Save Time</h3>
              <p>Quick barcode scanning and automated shopping lists make kitchen management effortless.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">🍽️</div>
              <h3>Discover New Recipes</h3>
              <p>Find exciting new dishes based on ingredients you already own.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="download">
        <div className="container">
          <div className="download-content">
            <h2>Ready to Transform Your Kitchen?</h2>
            <p>Join and save money and reduce food waste with PantryPal.</p>
            
            <div className="download-options">
              <div className="download-card">
                <div className="platform-icon">🍎</div>
                <h3>Download for iOS</h3>
                <p>Available on the App Store</p>
                <button className="btn btn-primary">Coming Soon</button>
              </div>
              
              <div className="download-card">
                <div className="platform-icon">🤖</div>
                <h3>Android Version</h3>
                <p>Coming in 2026</p>
                <button className="btn btn-secondary" disabled>Coming Soon</button>
              </div>
            </div>
            
            <div className="coming-soon-badge">
              <span>🚀 Launching Soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-icon">🥘</span>
                <span className="logo-text">PantryPal</span>
              </div>
              <p>Smart kitchen inventory management for a waste-free future.</p>
            </div>
            
            <div className="footer-section">
              <h4>Features</h4>
              <ul>
                <li>Smart Inventory</li>
                <li>Expiration Tracking</li>
                <li>Recipe Finder</li>
                <li>Shopping Lists</li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Contact</li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Connect</h4>
              <div className="social-links">
                <span>📱</span>
                <span>📧</span>
                <span>🐦</span>
                <span>📘</span>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 PantryPal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
