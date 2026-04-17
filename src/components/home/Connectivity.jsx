import React from 'react'

const Connectivity = () => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">One-Tap Connectivity</h2>
          <p className="text-lg md:text-xl mb-6 opacity-90">
            Seamlessly connect your AyuSynk device with our intuitive mobile app for instant access to patient data and real-time monitoring capabilities.
          </p>
          <button className="btn-primary bg-white text-primary hover:bg-gray-100 hover:text-primary-dark border-0">
            Download App
          </button>
        </div>
      </div>
    </section>
  )
}

export default Connectivity