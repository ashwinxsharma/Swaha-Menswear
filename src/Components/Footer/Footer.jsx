import React from 'react'

const Footer = () => {
  return (
    <div className=' flex  p-8 gap-30 justify-items-center ml-  bg-gray-800 text-white h-70'>
        <div className=' flex flex-col leading-16  '>
            <a className=' text-lg font-sans font- text-orange-400' href='#'> Home </a>
            <a className=' text-lg font-sans font- text- hover:text-orange-400' href='#'> Shop </a>
            <a className=' text-lg font-sans font- text- hover:text-orange-400' href='#'> About </a>
            <a className=' text-lg font-sans font- text- hover:text-orange-400' href='#'> Blog </a>
            <a className=' text-lg font-sans font- text- hover:text-orange-400' href='#'> Points Of Sale </a>
        </div>

        <div className='  flex flex-col gap-2'>
            <h1  className=' text-lg font-sans font- text-'> New Delhi, India</h1>
            <h1  className=' text-lg font-sans font- text-'> Pin Code: 110094</h1>
            <h1  className=' text-lg font-sans font- text-'> Email: Sashwin723@gmail.com</h1>
            <h1  className=' text-lg font-sans font- text-'> Tel: 8700482363</h1>
        </div>

        <div className=' flex flex-col '>
            <a href='#' className=' text-lg font-sans font- text-'> Shipping and Returns</a>
            <a href='#' className=' text-lg font-sans font- text-'> FAQ </a>
        </div>
    </div>
  )
}

export default Footer