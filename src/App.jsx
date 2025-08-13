import React from 'react'
import NavbarMain from './Components/NavbarMain'
import Home from './Components/Home/Home'
import Testimonial from './Components/Testimonials/Testimonial'
import Info from './Components/Info/Info'
import Footer from './Components/Footer/Footer'

import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import House from './Components/House/House'
import About from './Components/About/About'
import Blog from './Components/Blog/Blog'
import ShopMain from './Components/Shop/ShopMain'
import Sale from './Components/Sale/Sale'

const App = () => {
  return (
    <div >
      <Router>
        <Routes>
          <Route path='/' element = {<House />} />
          <Route path='/Home' element = {<House />} />
          <Route path='/About' element = {<About />} />
          <Route path='/Blog' element = {<Blog />} />
          <Route path='/Shop' element = {<ShopMain />} />
          <Route path='/Sale' element = {<Sale />} />
          
        </Routes>
      </Router>
    </div>
  )
}

export default App