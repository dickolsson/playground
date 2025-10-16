import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#f5f5f0]">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] bg-gradient-to-br from-[#722f37] to-[#2d1b1f] text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Experience the Essence of Provence!
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Where tradition meets excellence in every bottle. Discover our handcrafted wines from the heart of Southern France.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/wines"
                className="bg-[#d4af37] text-[#2d1b1f] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#c49d2e] transition-colors duration-200 text-center"
              >
                Explore Our Wines
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#2d1b1f] transition-colors duration-200 text-center"
              >
                Visit Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#722f37]" style={{ fontFamily: "'Playfair Display', serif" }}>
                A Legacy of Excellence
              </h2>
              <p className="text-lg text-[#4a4a4a] mb-4">
                Since 1892, Château de Provence has been crafting exceptional wines in the sun-drenched hills of Southern France. Our vineyards, blessed with the perfect Mediterranean climate, produce grapes of unparalleled quality.
              </p>
              <p className="text-lg text-[#4a4a4a] mb-6">
                Each bottle tells a story of passion, tradition, and the art of winemaking passed down through generations. We invite you to taste the difference that comes from over a century of dedication to excellence.
              </p>
              <Link
                href="/wines"
                className="text-[#722f37] font-semibold text-lg hover:text-[#d4af37] transition-colors inline-flex items-center"
              >
                Discover Our Collection
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="bg-[#722f37] h-[400px] rounded-lg shadow-2xl"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#722f37]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Choose Our Wines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#d4af37] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#722f37]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Artisanal Craftsmanship
              </h3>
              <p className="text-[#4a4a4a]">
                Every bottle is carefully crafted using traditional methods refined over generations.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#d4af37] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#722f37]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Terroir Excellence
              </h3>
              <p className="text-[#4a4a4a]">
                Our vineyards benefit from the unique soil and climate of the Provence region.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#d4af37] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#722f37]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Award-Winning Quality
              </h3>
              <p className="text-[#4a4a4a]">
                Recognized internationally for our commitment to producing exceptional wines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-[#722f37] to-[#2d1b1f] text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Experience Our Wines?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Visit our tasting room or contact us to learn more about our collection.
          </p>
          <Link
            href="/contact"
            className="bg-[#d4af37] text-[#2d1b1f] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#c49d2e] transition-colors duration-200 inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
