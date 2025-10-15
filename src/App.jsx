import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Wines from './pages/Wines'
import Contact from './pages/Contact'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="logo">Domaine du Soleil</Link>
            <ul className="nav-menu">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/wines">Our Wines</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wines" element={<Wines />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        
        <footer className="footer">
          <div className="footer-container">
            <p>&copy; 2024 Domaine du Soleil. All rights reserved.</p>
            <p>Southern France | Fine Wines Since 1895</p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
