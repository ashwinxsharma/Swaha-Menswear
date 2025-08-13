import React from 'react'

const Homefirst = () => {
  return (
    <div className='  relative h-screen bg-cover w-300 flex items-center justify-center ml-40 mt-15 flex-col' style={{backgroundImage: `url("/Images/Home1.jpg")`}}>
        <h1 className=' text-8xl text-white tracking-wide'> OUR NEW COLLECTION </h1>
        <a href='#' className=' text-2xl text-white tracking-wide border-2 border-white rounded-full p-3 mt-15 font-sans hover:bg-black'> Shop Now </a>
    </div>
  )
}

export default Homefirst