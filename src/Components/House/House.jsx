import React from 'react'
import NavbarMain from '../NavbarMain'
import Home from '../Home/Home'
import Testimonial from '../Testimonials/Testimonial'
import Info from '../Info/Info'
import Footer from '../Footer/Footer'
import OurProducts from '../Sale/OurProducts/OurProducts'

const House = () => {
  return (
    <div>
        <NavbarMain />
        <Home />
        <Testimonial />
        <OurProducts />
        <Info />
        <Footer />
    </div>
  )
}

export default House