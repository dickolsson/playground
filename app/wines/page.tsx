export default function Wines() {
  const wines = [
    {
      name: "Rosé de Provence",
      year: "2023",
      description: "A delicate and refreshing rosé with notes of strawberry, peach, and citrus. Perfect for warm summer evenings.",
      price: "€28",
      type: "Rosé",
    },
    {
      name: "Côtes de Provence Rouge",
      year: "2021",
      description: "A full-bodied red wine with rich flavors of black cherry, plum, and subtle hints of oak and spice.",
      price: "€35",
      type: "Red",
    },
    {
      name: "Blanc de Provence",
      year: "2023",
      description: "An elegant white wine featuring notes of white flowers, citrus, and minerality. Crisp and refreshing.",
      price: "€30",
      type: "White",
    },
    {
      name: "Réserve du Château Rouge",
      year: "2019",
      description: "Our premium reserve red, aged in French oak barrels. Complex notes of dark fruit, leather, and tobacco.",
      price: "€65",
      type: "Red Reserve",
    },
    {
      name: "Cuvée Prestige Rosé",
      year: "2022",
      description: "An exceptional rosé from our finest parcels. Elegant, with layers of red fruit and floral notes.",
      price: "€45",
      type: "Rosé Premium",
    },
    {
      name: "Vin de Pays Blanc",
      year: "2023",
      description: "A fresh and aromatic white wine with tropical fruit notes and a crisp finish. Great value.",
      price: "€22",
      type: "White",
    },
  ];

  const getTypeColor = (type: string) => {
    if (type.includes('Rosé')) return 'bg-pink-100 text-pink-800';
    if (type.includes('Red')) return 'bg-red-100 text-red-800';
    if (type.includes('White')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-[#f5f5f0] min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#722f37] to-[#2d1b1f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Wine Collection
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Explore our carefully curated selection of wines, each bottle a testament to our dedication to excellence.
          </p>
        </div>
      </section>

      {/* Wines Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wines.map((wine, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-[#722f37] to-[#2d1b1f]"></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getTypeColor(wine.type)}`}>
                      {wine.type}
                    </span>
                    <span className="text-[#4a4a4a] font-semibold">{wine.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-[#722f37]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {wine.name}
                  </h3>
                  <p className="text-[#4a4a4a] mb-4 leading-relaxed">
                    {wine.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-2xl font-bold text-[#d4af37]">{wine.price}</span>
                    <button className="bg-[#722f37] text-white px-4 py-2 rounded-lg hover:bg-[#5a2329] transition-colors duration-200">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6 text-[#722f37]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Interested in Our Wines?
          </h2>
          <p className="text-xl text-[#4a4a4a] mb-8">
            Contact us for pricing, availability, or to schedule a private tasting at our château.
          </p>
          <a
            href="/contact"
            className="bg-[#d4af37] text-[#2d1b1f] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#c49d2e] transition-colors duration-200 inline-block"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
