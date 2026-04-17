import React from 'react'
import { Link } from 'react-router-dom'

const ProductHero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden mt-[70px]">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover">
          <source src="https://ayusynk.ai/wp-content/uploads/2024/07/pr-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-2xl text-white animate-slide-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">Ayusynk 2 Pro lite</h1>
          <p className="text-xl md:text-2xl mb-6 opacity-90">The real time screening Digital Stethoscope for Connected Care.</p>
          <div className="text-4xl md:text-5xl font-bold mb-2">₹28,000.00</div>
          <p className="text-sm opacity-80 mb-8">₹22,000 + ₹6,000/year for algorithm, 20000 for 1 time integration cost within scope</p>
          <div className="flex flex-wrap gap-4">
            <Link to="#" className="btn-primary">Buy now</Link>
            <Link to="#" className="btn-secondary">Request a demo</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductHero