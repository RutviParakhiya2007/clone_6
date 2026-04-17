import React from 'react'

const WhatsInBox = () => {
  const items = [
    { icon: 'M2 3h20v14H2z M8 21h8 M12 17v4', text: 'AyuSynk Device' },
    { icon: 'M5 12.55a11 11 0 0 1 14.08 0 M1.42 9a16 16 0 0 1 21.16 0 M8.53 16.11a6 6 0 0 1 6.95 0 M12 20h.01', text: 'USB Cable' },
    { icon: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 8v4l3 3', text: 'Earphones' },
    { icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z', text: 'Binaural' },
    { icon: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5', text: 'Chestpiece' },
    { icon: 'M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2', text: 'Warranty Card' },
  ]

  return (
    <section className="py-16 md:py-20">
      <div className="container-custom">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-text-dark mb-12">
          What's in the Box
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((item, index) => (
            <div 
              key={index}
              className="bg-bg-light p-6 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto mb-3 text-primary">
                <path d={item.icon} />
              </svg>
              <h4 className="text-sm font-semibold text-text-dark">{item.text}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhatsInBox