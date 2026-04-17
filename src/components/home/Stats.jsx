import React from 'react'

const Stats = () => {
  const stats = [
    { number: '11000+', label: 'Devices sold' },
    { number: '65000+', label: 'Patient' },
    { number: '300000+', label: 'No. of recordings' },
  ]

  return (
    <section className="py-16 md:py-20 bg-bg-light">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 md:p-8 animate-slide-up" style={{ animationDelay: `${index * 200}ms` }}>
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</h3>
              <p className="text-text-light text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats