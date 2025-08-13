import React from 'react'
import { GiBee } from 'react-icons/gi'

const NavbarLogo = () => {
  return (
    <div className=' flex flex-col gap-3'>
         <a className=' text-3xl font-sans text-cyan-600 tracking-wider text-center ml-15' href='/home'> <GiBee /> </a>
        <a className=' text-xl font-sans text-cyan-600 tracking-wider' href='/home'>Swaha Menswear</a>
    </div>
  )
}

export default NavbarLogo