import React from 'react'

const FeatureBadges = () => {
  const badges = [
    { icon: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5', text: '60X Amplification' },
    { icon: 'M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2', text: 'Denoise' },
    { icon: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 8v4l3 3', text: 'Dedicated Filters for Heart and Lungs' },
  ]

  return (
    <div className="container-custom">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {badges.map((badge, index) => (
          <div 
            key={index}
            className="bg-bg-light p-8 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto mb-4 text-primary">
              <path d={badge.icon} />
            </svg>
            <h3 className="text-lg font-semibold text-primary">{badge.text}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeatureBadges