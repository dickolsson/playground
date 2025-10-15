import React, { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real application, you would send this data to a server
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="flex-1 py-8 px-8 bg-[#f9f7f4]">
      <div className="text-center mb-12 py-8">
        <h1 className="text-5xl mb-4 text-wine-dark font-serif">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600">
          We would love to hear from you
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12">
        <div className="bg-white p-8 rounded-lg shadow-lg h-fit">
          <h2 className="text-3xl mb-8 text-wine-dark font-serif">
            Visit Our Winery
          </h2>
          
          <div className="mb-8">
            <h3 className="text-xl mb-3 text-wine-primary">
              📍 Address
            </h3>
            <p className="my-1 text-gray-700 leading-relaxed">Domaine du Soleil</p>
            <p className="my-1 text-gray-700 leading-relaxed">Route des Vins</p>
            <p className="my-1 text-gray-700 leading-relaxed">13210 Saint-Rémy-de-Provence</p>
            <p className="my-1 text-gray-700 leading-relaxed">France</p>
          </div>
          
          <div className="mb-8">
            <h3 className="text-xl mb-3 text-wine-primary">
              📞 Phone
            </h3>
            <p className="text-gray-700 leading-relaxed">+33 (0)4 90 92 XX XX</p>
          </div>
          
          <div className="mb-8">
            <h3 className="text-xl mb-3 text-wine-primary">
              ✉️ Email
            </h3>
            <p className="text-gray-700 leading-relaxed">contact@domainedusoleil.fr</p>
          </div>
          
          <div className="mb-0">
            <h3 className="text-xl mb-3 text-wine-primary">
              🕐 Visiting Hours
            </h3>
            <p className="my-1 text-gray-700 leading-relaxed">Monday - Saturday: 10:00 - 18:00</p>
            <p className="my-1 text-gray-700 leading-relaxed">Sunday: By appointment only</p>
            <p className="my-1 text-gray-700 leading-relaxed">Closed on public holidays</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl mb-6 text-wine-dark font-serif">
            Send us a Message
          </h2>
          {submitted && (
            <div className="bg-green-500 text-white p-4 rounded mb-6 text-center">
              Thank you for your message! We'll get back to you soon.
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col">
              <label htmlFor="name" className="mb-2 font-semibold text-wine-dark">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="p-3 border-2 border-gray-300 rounded text-base transition-colors focus:outline-none focus:border-wine-primary"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2 font-semibold text-wine-dark">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="p-3 border-2 border-gray-300 rounded text-base transition-colors focus:outline-none focus:border-wine-primary"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="subject" className="mb-2 font-semibold text-wine-dark">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="p-3 border-2 border-gray-300 rounded text-base transition-colors focus:outline-none focus:border-wine-primary"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="message" className="mb-2 font-semibold text-wine-dark">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
                className="p-3 border-2 border-gray-300 rounded text-base resize-y min-h-[120px] transition-colors focus:outline-none focus:border-wine-primary"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="bg-wine-primary text-white py-4 px-8 border-none rounded text-lg font-bold cursor-pointer transition-all hover:bg-wine-secondary hover:-translate-y-1"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
