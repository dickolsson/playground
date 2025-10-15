import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="flex-1">
      <section className="bg-gradient-to-br from-wine-primary via-wine-secondary to-wine-dark text-white py-24 px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-6xl mb-4 font-serif text-wine-gold">
            Domaine du Soleil
          </h1>
          <p className="text-2xl lg:text-3xl mb-6 font-light">
            Exceptional Wines from the Heart of Southern France
          </p>
          <p className="text-lg lg:text-xl leading-relaxed opacity-95">
            Experience the authentic taste of Provence through our carefully crafted wines, 
            produced with passion and tradition since 1895.
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl mb-8 text-center text-wine-dark font-serif">
            Our Story
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-lg lg:text-xl leading-relaxed">
                Nestled in the sun-drenched hills of Provence, Domaine du Soleil has been 
                producing exceptional wines for over a century. Our vineyards benefit from 
                the perfect combination of Mediterranean climate, limestone-rich soils, and 
                the gentle mistral winds that sweep through our valley.
              </p>
              <p className="text-lg lg:text-xl leading-relaxed">
                Each bottle tells the story of our terroir, our dedication to sustainable 
                viticulture, and our commitment to preserving traditional winemaking methods 
                while embracing modern innovation.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl lg:text-2xl mb-2 text-wine-primary">
                  🍇 Sustainable Vineyard
                </h3>
                <p className="text-gray-600">Organic and biodynamic practices</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl lg:text-2xl mb-2 text-wine-primary">
                  🏆 Award-Winning
                </h3>
                <p className="text-gray-600">Recognized internationally</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl lg:text-2xl mb-2 text-wine-primary">
                  👨‍🌾 Family Tradition
                </h3>
                <p className="text-gray-600">Five generations of expertise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-wine-dark text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl mb-4 font-serif">
            Discover Our Wines
          </h2>
          <p className="text-xl lg:text-2xl mb-8 opacity-90">
            Explore our selection of premium wines crafted with care and passion
          </p>
          <Link 
            to="/wines" 
            className="inline-block bg-wine-gold text-wine-dark py-4 px-10 no-underline rounded font-bold text-lg lg:text-xl transition-all hover:bg-[#c19b2e] hover:-translate-y-1"
          >
            View Our Collection
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
