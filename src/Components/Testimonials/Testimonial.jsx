import React from 'react'
import test from '../Testimonials/Testimonial1.jpg'
import test2 from '../Testimonials/Testimonial2.jpg'
import test3 from '../Testimonials/Testimonial3.jpg'



const Testimonial = () => {
  return (
    <div className=' h-110 w-110 p-2 ml-15 flex gap-15  '>
    <img src={test} />
    <img src={test2} />
    <img src={test3} />
    
    </div>
  )
}

export default Testimonial