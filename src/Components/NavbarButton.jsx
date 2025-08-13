import React from 'react'
import { FaCartArrowDown } from 'react-icons/fa'

const NavbarButton = () => {
  return (
    <div className=' mt-10'>
      <a className=' text-4xl font-sans text-amber-600 tracking-18 ' href='/shop' >  <FaCartArrowDown /></a>
    </div>
  )
}

export default NavbarButton