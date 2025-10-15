import React from 'react'

function Wines() {
  const wines = [
    {
      id: 1,
      name: "Soleil Rouge",
      type: "Red Wine",
      grapes: "Grenache, Syrah, Mourvèdre",
      year: "2021",
      description: "A bold and elegant blend with notes of dark cherry, spice, and Mediterranean herbs. Perfect with grilled meats and aged cheeses.",
      price: "€28"
    },
    {
      id: 2,
      name: "Provence Rosé",
      type: "Rosé Wine",
      grapes: "Cinsault, Grenache",
      year: "2023",
      description: "Crisp and refreshing with delicate aromas of strawberry and citrus. The quintessential summer wine of southern France.",
      price: "€22"
    },
    {
      id: 3,
      name: "Blanc de Soleil",
      type: "White Wine",
      grapes: "Vermentino, Roussanne",
      year: "2022",
      description: "A vibrant white with floral notes and hints of white peach and almond. Excellent with seafood and light pasta dishes.",
      price: "€25"
    },
    {
      id: 4,
      name: "Réserve du Domaine",
      type: "Red Wine",
      grapes: "Syrah",
      year: "2019",
      description: "Our premium cuvée aged 18 months in oak. Complex aromas of blackberry, violet, and black pepper with a long, elegant finish.",
      price: "€45"
    },
    {
      id: 5,
      name: "Côtes de Provence",
      type: "Red Wine",
      grapes: "Grenache, Carignan",
      year: "2022",
      description: "A classic Provençal red with bright fruit flavors and soft tannins. Versatile and food-friendly for everyday enjoyment.",
      price: "€20"
    },
    {
      id: 6,
      name: "Blanc de Blanc",
      type: "White Wine",
      grapes: "Rolle (Vermentino)",
      year: "2023",
      description: "Fresh and mineral with notes of lemon zest and white flowers. A perfect aperitif wine or companion to fresh oysters.",
      price: "€24"
    }
  ]

  return (
    <div className="flex-1 py-8 px-8 bg-[#f9f7f4]">
      <div className="text-center mb-12 py-8">
        <h1 className="text-5xl mb-4 text-wine-dark font-serif">
          Our Wine Collection
        </h1>
        <p className="text-xl text-gray-600">
          Discover the diverse expressions of our terroir through our carefully crafted wines
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {wines.map((wine) => (
          <div 
            key={wine.id} 
            className="bg-white p-8 rounded-lg shadow-lg transition-all hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="text-5xl text-center mb-4">🍷</div>
            <h3 className="text-3xl mb-2 text-wine-dark font-serif">
              {wine.name}
            </h3>
            <span className="inline-block bg-wine-primary text-white py-1 px-3 rounded-full text-sm mb-4">
              {wine.type}
            </span>
            <div className="mt-4">
              <p className="my-2 text-gray-700">
                <strong className="text-wine-dark">Vintage:</strong> {wine.year}
              </p>
              <p className="my-2 text-gray-700">
                <strong className="text-wine-dark">Grapes:</strong> {wine.grapes}
              </p>
              <p className="mt-4 leading-relaxed italic border-t border-gray-200 pt-4 text-gray-700">
                {wine.description}
              </p>
              <p className="text-2xl text-wine-gold font-bold mt-4">
                {wine.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wines
