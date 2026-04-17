import React from 'react'
import { Link } from 'react-router-dom'

const CTASection = () => {
  const partners = ['FICCI', 'BETIC', 'BIRAC', 'SINE']

  return (
    <section className="py-16 md:py-20 bg-dark-bg text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">Get in Touch with Us Today!</h2>
        
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          <Link to="/contact" className="btn-primary">
            Contact us
          </Link>
          <Link to="#" className="btn-secondary">
            Book a Demo
          </Link>
        </div>

        <div className="bg-dark-card rounded-full py-8 px-6 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <span className="text-white font-medium">We are proudly supported by</span>
            <div className="flex flex-wrap items-center gap-8">
              {partners.map((partner) => (
                <div 
                  key={partner}
                  className="text-white/70 text-lg font-semibold transition-all hover:text-white hover:scale-110 cursor-pointer"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection