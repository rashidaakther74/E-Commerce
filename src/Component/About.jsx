import React from 'react'
import Navbar from './shared/Navbar'
import AboutImage from '../assets/images.jpeg'
import { FaFacebookF } from 'react-icons/fa'
import { IoLogoInstagram, IoLogoTwitter } from 'react-icons/io'
const About = () => {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className="text-center mt-12">
  <h2 className="text-3xl font-bold text-black"><span className='text-red-700 font-semibold'>About</span> Us</h2>
  <p className="text-gray-600 mt-2 text-sm">
    Delivering quality, trust, and affordability to your doorstep
  </p>
</div>
      <div className='flex justify-center items-center ml-50 mt-12 gap-8'>
        <div className='w-[50%]'>
          <p className='text-[13px] text-red-600 font-semibold'>“At E-Shop, we are dedicated to curating a collection of high-quality, trendy, and affordable products, ensuring that every shopping experience is not only enjoyable but also memorable. Our mission is to bring convenience, style, and satisfaction straight to your doorstep.”</p>
          </div>
          <div className='w-[50%]'>
            <img src={AboutImage} alt="" />
          </div>
          </div>
      <button className='ml-50 border px-2 py-1 mb-2 bg-blue-600 text-white'>Read More
      </button>
      <div className='flex gap-1 ml-50 mb-1 text-red-700 font-semibold'>
        <FaFacebookF />
        <IoLogoTwitter />
        <IoLogoInstagram />
      </div>
      <div className="ml-40 mt-5 p-4 bg-white w-[20%] rounded-xl mb-8">
    <h3 className=" font-bold text-red-800 mb-2">Contact Information</h3>
    <p className=" text-blue-700 text-[13px] font-semibold"><span className="font-bold text-gray-700 text-[16px]">Name:</span> Rashida Akther</p>
    <p className=" text-blue-700 text-[13px] font-semibold text-nowrap"><span className="font-bold text-gray-700 text-[16px]">Email:</span> rashidaakther774@gmail.com</p>
    <p className=" text-blue-700 text-[13px] font-semibold text-nowrap"><span className="font-bold text-gray-700 text-[16px]">Address:</span> Matarkapon, Moulvibazer</p>
  </div>
      </div>
  )
}

export default About