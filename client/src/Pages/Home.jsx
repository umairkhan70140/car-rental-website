import React from 'react'
import Hero from '../Components/Hero'
import CarCrads from '../Components/CarCrads'
import FeatureSection from '../Components/FeatureSection'
import Banner from '../Components/Banner'
import Testimonial from '../Components/Testimonial'
import Newsletter from '../Components/Newsletter'

function Home() {
  return (
    <div>
       <Hero/>
       <FeatureSection/>
       <Banner/>
       <Testimonial/>
       <Newsletter/>
    </div>
  )
}

export default Home
