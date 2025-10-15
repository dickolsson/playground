import React from 'react'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Domaine du Soleil</h1>
          <p className="tagline">Exceptional Wines from the Heart of Southern France</p>
          <p className="hero-description">
            Experience the authentic taste of Provence through our carefully crafted wines, 
            produced with passion and tradition since 1895.
          </p>
        </div>
      </section>

      <section className="about">
        <div className="about-container">
          <h2>Our Story</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Nestled in the sun-drenched hills of Provence, Domaine du Soleil has been 
                producing exceptional wines for over a century. Our vineyards benefit from 
                the perfect combination of Mediterranean climate, limestone-rich soils, and 
                the gentle mistral winds that sweep through our valley.
              </p>
              <p>
                Each bottle tells the story of our terroir, our dedication to sustainable 
                viticulture, and our commitment to preserving traditional winemaking methods 
                while embracing modern innovation.
              </p>
            </div>
            <div className="about-features">
              <div className="feature">
                <h3>🍇 Sustainable Vineyard</h3>
                <p>Organic and biodynamic practices</p>
              </div>
              <div className="feature">
                <h3>🏆 Award-Winning</h3>
                <p>Recognized internationally</p>
              </div>
              <div className="feature">
                <h3>👨‍🌾 Family Tradition</h3>
                <p>Five generations of expertise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-container">
          <h2>Discover Our Wines</h2>
          <p>Explore our selection of premium wines crafted with care and passion</p>
          <a href="/wines" className="cta-button">View Our Collection</a>
        </div>
      </section>
    </div>
  )
}

export default Home
