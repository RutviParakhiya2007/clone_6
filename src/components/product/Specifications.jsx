import React from 'react'

const Specifications = () => {
  const specCategories = [
    {
      title: 'Battery & Power Features',
      specs: [
        { label: 'Charging time', value: 'Max < 2hrs*' },
        { label: 'Continuous battery backup', value: '8hrs*' },
        { label: 'Battery type', value: 'Li-ion Polymer' },
        { label: 'Battery capacity', value: '3.7V 500mAh' },
      ]
    },
    {
      title: 'Audio Features',
      specs: [
        { label: 'Audio Output', value: 'Built in speakers' },
        { label: 'Sound amplification', value: 'Upto 60x' },
        { label: 'Minimize ambient noise', value: 'Noise reduction' },
        { label: 'Volume control', value: 'Adjust volume level' },
        { label: 'Frequency range', value: '20Hz - 20000Hz' },
      ]
    },
    {
      title: 'Other Features',
      specs: [
        { label: 'Material', value: 'Durable construction' },
        { label: 'Filters', value: 'Heart and lung filters' },
        { label: 'Weight', value: '800gms' },
        { label: 'Type', value: 'Electronic/Digital' },
      ]
    },
  ]

  return (
    <section className="py-16 md:py-20 bg-bg-light">
      <div className="container-custom">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-text-dark mb-12">
          SPECIFICATIONS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specCategories.map((category, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-primary mb-4 pb-2 border-b-2 border-primary">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.specs.map((spec, index) => (
                  <div key={index} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="font-semibold text-text-dark">{spec.label}</span>
                    <span className="text-text-light">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Specifications