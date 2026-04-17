import React from 'react'
import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import Products from '../components/home/Products'
import Features from '../components/home/Features'
import Connectivity from '../components/home/Connectivity'
import CTASection from '../components/home/CTASection'

const HomePage = () => {
  return (
    <>
      <Hero />
      <Stats />
      <Products />
      <Features />
      <Connectivity />
      <CTASection />
    </>
  )
}

export default HomePage