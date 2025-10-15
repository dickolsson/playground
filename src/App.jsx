import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Wines from './pages/Wines'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <nav className="bg-wine-dark text-white px-4 py-4 lg:px-8 sticky top-0 z-50 shadow-md">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
            <Link to="/" className="text-2xl font-bold text-wine-gold font-serif">
              Domaine du Soleil
            </Link>
            <ul className="flex list-none gap-8">
              <li>
                <Link to="/" className="text-white hover:text-wine-gold transition-colors font-medium">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/wines" className="text-white hover:text-wine-gold transition-colors font-medium">
                  Our Wines
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white hover:text-wine-gold transition-colors font-medium">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wines" element={<Wines />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        
        <footer className="bg-wine-dark text-white py-8 text-center mt-auto">
          <div className="max-w-7xl mx-auto px-4">
            <p className="mb-2 opacity-90">&copy; 2024 Domaine du Soleil. All rights reserved.</p>
            <p className="opacity-90">Southern France | Fine Wines Since 1895</p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
