import React from 'react'
import NavbarMain from '../NavbarMain'
import Footer from '../Footer/Footer'
const Product = [
 {
        image: '/Images/camera.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },

    {
        image: '/Images/bag.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
    {
        image: '/Images/tshirt.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },
    {
        image: '/Images/shoes.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
     {
        image: '/Images/cap.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },

    {
        image: '/Images/watch.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
    {
        image: '/Images/jeans.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },
    {
        image: '/Images/slippers.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
     {
        image: '/Images/camera.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },

    {
        image: '/Images/bag.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
    {
        image: '/Images/tshirt.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },
    {
        image: '/Images/shoes.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
     {
        image: '/Images/cap.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },

    {
        image: '/Images/watch.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
    {
        image: '/Images/jeans.jpg',
        title: 'I am a Product',
        Description: '$140.00'
    },
    {
        image: '/Images/slippers.jpg',
        title: 'I am a Product',
        Description: '$180.00'
    },
]

const ShopMain = () => {
  return (
    <div>
    <NavbarMain />
        <div>
            <h1 className=' text-5xl text-cyan-600 text-center font-sans p-10'> Shop Products</h1>
        </div>
        <div className=' grid grid-cols-3 p-10 gap-10'>
            {Product.map((shops,index) => (
                <div className='' key={index}>
                    <img className=' h-60 transform transition duration-300 hover:scale-105' src={shops.image} />
                    <div>
                        <h1 className=' text-center'>{shops.title}</h1>
                        <p className=' text-center'>{shops.Description}</p>
                    </div>
                </div>
            ))}
        </div>
        <Footer />
    </div>
  )
}

export default ShopMain