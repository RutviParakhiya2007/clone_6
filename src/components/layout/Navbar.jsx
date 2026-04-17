import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    {
      title: 'Products',
      dropdown: [
        { name: 'AyuSynk 2 Pro Lite', path: '/ayusynk-pro-lite' },
        { name: 'AyuSynk 2 Pro Advance', path: '#' },
        { name: 'AyuSynk 2 Base', path: '#' },
        { name: 'AyuSynk 2+', path: '#' },
      ]
    },
    {
      title: 'Solution',
      dropdown: [
        { name: 'Telemedicine', path: '#' },
        { name: 'Doctors', path: '#' },
      ]
    },
    { title: 'Partner', path: '#' },
    {
      title: 'Company',
      dropdown: [
        { name: 'About Us', path: '#' },
        { name: 'Contact Us', path: '/contact' },
      ]
    },
    { title: 'Blogs', path: '#' },
  ]

  return (
    <nav className="bg-dark-bg shadow-lg fixed w-full top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="logo">
            <img 
              src="https://ayusynk.ai/wp-content/uploads/2024/07/logo-1.png"
              alt="AyuSynk Logo"
              className="h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.title} className="relative dropdown">
                {item.dropdown ? (
                  <>
                    <span className="nav-link cursor-pointer">{item.title}</span>
                    <div className="dropdown-menu">
                      {item.dropdown.map((dropItem) => (
                        <Link 
                          key={dropItem.name}
                          to={dropItem.path}
                          className="dropdown-item"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link to={item.path} className="nav-link">
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Book Demo Button */}
          <Link to="#" className="hidden lg:block btn-primary ml-8 text-sm px-6 py-2.5">
            Book a Demo
          </Link>

          {/* Mobile Menu Toggle */}
          <label htmlFor="mobile-menu-toggle" className="lg:hidden flex flex-col gap-1 cursor-pointer">
            <input 
              type="checkbox" 
              id="mobile-menu-toggle" 
              className="hidden peer"
              checked={isMobileMenuOpen}
              onChange={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </label>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-screen pb-6' : 'max-h-0'}`}>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.title} className="py-2">
                {item.dropdown ? (
                  <details className="group">
                    <summary className="nav-link list-none cursor-pointer flex justify-between items-center">
                      {item.title}
                      <svg className="w-4 h-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="pl-4 mt-2 space-y-2">
                      {item.dropdown.map((dropItem) => (
                        <Link
                          key={dropItem.name}
                          to={dropItem.path}
                          className="block text-dark-text hover:text-primary transition-colors py-1"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link to={item.path} className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-4">
              <Link to="#" className="btn-primary w-full text-center">
                Book a Demo
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar