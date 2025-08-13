import React from 'react'

const Homesecond = () => {
  return (
    <div className=' flex gap-15 justify-center p-15'>
        <div className=' relative h-185 bg-cover w-120 ' style={{backgroundImage: `url("/Images/Home2.jpg")`}}>
        <h1 className=' text-6xl text-white font-sans text-center mt-75 font-bold tracking-wide'> OUR STORY</h1>

        </div>

        <div className=' relative h-185 bg-cover w-120  ' style={{backgroundImage: `url("/Images/Home3.jpg")`}}>
         <h1 className=' text-6xl text-white font-sans text-center mt-75 font-bold tracking-wide'> OUR BLOG</h1>
         </div>
    </div>
  )
}

export default Homesecond