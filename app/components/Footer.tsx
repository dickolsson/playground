export default function Footer() {
  return (
    <footer className="bg-[#2d1b1f] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Château de Provence
            </h3>
            <p className="text-gray-300">
              Crafting exceptional wines from the sun-kissed vineyards of Southern France since 1892.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Visit Us
            </h4>
            <address className="text-gray-300 not-italic">
              Route des Vins<br />
              13100 Aix-en-Provence<br />
              France
            </address>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Contact
            </h4>
            <p className="text-gray-300">
              Email: info@chateaudeprovence.fr<br />
              Phone: +33 4 42 12 34 56
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Château de Provence. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
