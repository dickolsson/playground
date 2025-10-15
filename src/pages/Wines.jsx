import React from 'react'
import './Wines.css'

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
    <div className="wines">
      <div className="wines-header">
        <h1>Our Wine Collection</h1>
        <p>Discover the diverse expressions of our terroir through our carefully crafted wines</p>
      </div>
      
      <div className="wines-grid">
        {wines.map((wine) => (
          <div key={wine.id} className="wine-card">
            <div className="wine-icon">🍷</div>
            <h3>{wine.name}</h3>
            <span className="wine-type">{wine.type}</span>
            <div className="wine-details">
              <p><strong>Vintage:</strong> {wine.year}</p>
              <p><strong>Grapes:</strong> {wine.grapes}</p>
              <p className="wine-description">{wine.description}</p>
              <p className="wine-price">{wine.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wines
