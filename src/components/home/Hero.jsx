import React from 'react'

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden mt-[70px]">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover">
          <source src="https://ayusynk.ai/wp-content/uploads/2024/07/home-page.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl px-4 animate-fade-in">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Experience the future of precision monitoring with <span className="text-primary">AyuSynk</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl opacity-90">ayusynk.ai</p>
      </div>
    </section>
  )
}

export default Hero