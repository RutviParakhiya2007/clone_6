import React from 'react'
import ContactHero from '../components/contact/ContactHero'
import Locations from '../components/contact/Locations'
import ContactInfo from '../components/contact/ContactInfo'
import CTASection from '../components/home/CTASection'

const ContactPage = () => {
  return (
    <>
      <ContactHero />
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Locations />
            <ContactInfo />
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}

export default ContactPage