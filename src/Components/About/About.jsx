import React from 'react'
import NavbarMain from '../NavbarMain'
import Footer from '../Footer/Footer'

const About = () => {
  return (
    <div>
    <NavbarMain />
        <div className=' p-10 mt-15'>
        <h1 className=' text-5xl font-sans font-bold text-center text-cyan-600'>
             The Story of Swaha Menswear</h1>
            <p className=' text-xl text-black leading-10 tracking-widest p-10 mt-12'>I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page. I’m a great place for you to tell a story and let your users know a little more about you.</p>
            <p className=' text-xl text-black leading-10 tracking-widest p-10 mt-5'>This is a great space to write long text about your company and your services. You can use this space to go into a little more detail about your company. Talk about your team and what services you provide. Tell your visitors the story of how you came up with the idea for your business and what makes you different from your competitors. Make your company stand out and show your visitors who you are.</p>
        </div>
        <Footer />
    </div>
  )
}

export default About