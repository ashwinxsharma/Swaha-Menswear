import React from 'react'
import { FaShippingFast } from 'react-icons/fa'
import { FaServicestack } from 'react-icons/fa'
import { FaPaypal } from 'react-icons/fa'

const Info = () => {
  return (
    <div className=' flex text-xl h-80 font-serif tracking-wide w-380 justify-evenly p-5 gap-45 items-center bg-gray-300 border-2 border-gray-800'>
        <div>
        <h1 className=' text-5xl ml-23 mb-5'> <FaShippingFast /></h1>
          <h1>Free shipping and returns</h1>
        </div>
        <div>
        <h1 className=' text-5xl ml-17 mb-5'> <FaPaypal /></h1>
          <h1> Secured payments</h1>
        </div>
       <div>
       <h1 className=' text-5xl ml-13 mb-5'> <FaServicestack /></h1>
         <h1>Customer service</h1>
         
       </div>
    </div>
  )
}

export default Info