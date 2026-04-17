import React from 'react'
import ProductHero from '../components/product/ProductHero'
import ProductDetails from '../components/product/ProductDetails'
import FeatureBadges from '../components/product/FeatureBadges'
import Specifications from '../components/product/Specifications'
import WhatsInBox from '../components/product/WhatsInBox'
import CTASection from '../components/home/CTASection'

const ProductPage = () => {
  return (
    <>
      <ProductHero />
      <ProductDetails />
      <FeatureBadges />
      <Specifications />
      <WhatsInBox />
      <CTASection />
    </>
  )
}

export default ProductPage