import React from 'react'

const Locations = () => {
  const locations = [
    {
      title: 'Ayu Devices Pvt Ltd - Bengaluru',
      address: '2nd floor, ICICI Bank, metro station, Gubbalala Main Rd, above SBI BANK, near ksit college, Raghuvanahalli, Bangalore City Municipal Corporation Layout, Bengaluru, Karnataka 560062'
    },
    {
      title: 'Ayu Devices Pvt Ltd - Mumbai',
      address: '6032, 6th Floor, Indian Institute of Technology Bombay, Rahul Bajaj Technology Innovation Center, Ayu Devices Pvt Ltd, 3, YP Rd, Powai, Mumbai, Maharashtra 400076'
    }
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-text-dark mb-6">Our locations</h3>
      {locations.map((location, index) => (
        <div 
          key={index}
          className="bg-bg-light p-6 rounded-xl transition-all hover:shadow-md"
        >
          <h4 className="text-lg font-semibold text-primary mb-2">{location.title}</h4>
          <p className="text-text-light leading-relaxed">{location.address}</p>
        </div>
      ))}
    </div>
  )
}

export default Locations