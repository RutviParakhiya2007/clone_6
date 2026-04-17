import React from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
  const products = [
    { name: 'AyuSynk 2 Pro Lite', path: '/ayusynk-pro-lite' },
    { name: 'AyuSynk 2 Pro Advance', path: '#' },
    { name: 'AyuSynk 2 Base', path: '#' },
  ]

  return (
    <section className="py-16 md:py-20 bg-dark-bg text-center">
      <div className="container-custom">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark-text mb-12">
          Sync Digital Technology for a Superior Healthcare Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <Link 
              key={index}
              to={product.path}
              className="bg-dark-card rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 animate-slide-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="h-72 bg-gradient-to-br from-blue-900 to-primary flex items-center justify-center">
                <img 
                  src="https://ayusynk.ai/wp-content/uploads/2025/08/d-stetho-2.png"
                  alt={product.name}
                  className="w-full h-full object-contain p-8"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{product.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products