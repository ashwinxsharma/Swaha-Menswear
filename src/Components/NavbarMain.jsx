import React from 'react'
import NavbarLogo from './NavbarLogo'
import NavbarLinks from './NavbarLinks'
import NavbarButton from './NavbarButton'

const NavbarMain = () => {
  return (
    <nav className=' '>
    <div className=' flex justify-between p-10 border-2 border-gray-300 bg-gray-800 '>
        <NavbarLogo />
        <NavbarLinks />
        <NavbarButton />
    </div>
    </nav>
  )
}

export default NavbarMain