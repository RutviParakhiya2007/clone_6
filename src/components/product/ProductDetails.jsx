import React from 'react'

const ProductDetails = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="bg-black rounded-2xl p-12 flex items-center justify-center min-h-[400px]">
            <img 
              src="https://ayusynk.ai/wp-content/uploads/2025/08/d-stetho-2.png"
              alt="AyuSynk 2 Pro Lite"
              className="max-w-full h-auto rounded-lg"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-text-dark">
              The Digital Stethoscope for Tele Auscultation
            </h2>
            <p className="text-text-light text-lg leading-relaxed mb-4">
              The AyuSynk 2Pro Lite is designed to seamlessly integrate into your clinical workflow, offering 100 real-time screenings per day. It delivers unmatched sound quality with 60x amplification, advanced noise cancellation, and AI-based detection.
            </p>
            <p className="text-text-light text-lg leading-relaxed">
              This digital stethoscope facilitates recording, sharing, and visualizing auscultation sounds through the AyuShare app, enabling better clinical decisions and elevating patient care.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails