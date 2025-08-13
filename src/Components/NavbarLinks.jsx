import React from 'react'

const NavbarLinks = () => {
  return (
    <div className=' flex justify-between gap-15 mt-10    '>
      <a className=' text-lg font-sans font- text-amber-600 tracking-wide hover:border-2 hover:border-white' href='/home'> Home </a>
      <a className=' text-lg font-sans font- text-white tracking-wide hover:border-2 hover:border-white' href='/shop'> Shop </a>
      <a className=' text-lg font-sans font- text-white tracking-wide hover:border-2 hover:border-white' href='/about'> About </a>
      <a className=' text-lg font-sans font- text-white tracking-wide hover:border-2 hover:border-white' href='/blog'> Blog </a>
      <a className=' text-lg font-sans font- text-white tracking-wide hover:border-2 hover:border-white' href='/sale'> Points Of Sale </a>
    </div>
  )
}

export default NavbarLinks