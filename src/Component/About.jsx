import React from 'react'
import Navbar from './shared/Navbar'

const About = () => {
  return (
    <div>
      <Navbar />

      <div className='flex justify-center items-center ml-40 mt-12'>
        <div className='w-[50%]'>
          <h1 className='text-[30px] font-semibold'>About US</h1>
          <p className='text-[13px] text-red-600 font-semibold'>“At E-Shop, we are dedicated to curating a collection of high-quality, trendy, and affordable products, ensuring that every shopping experience is not only enjoyable but also memorable. Our mission is to bring convenience, style, and satisfaction straight to your doorstep.”</p>
          </div>
          <div className='w-[50%]'>
            <img src="src/assets/images.jpeg" alt="" />
          </div>
          </div>
      <button className='ml-40 border px-2 py-1 mb-20 bg-blue-600 text-white'>Read More</button>
      </div>
  )
}

export default About