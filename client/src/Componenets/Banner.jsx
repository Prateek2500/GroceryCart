import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <div className='relative'>
      {/* Banner Images */}
      <img src={assets.main_banner_bg} alt="" className='w-full hidden md:block' />
      <img src={assets.main_banner_bg_sm} alt="" className='w-full md:hidden' />

      {/* Overlay Text and Buttons */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 md:px-0">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">Freshness Delivered</h1>

        {/* Mobile Button */}
        <Link
          to="/products"
          className='group flex items-center gap-2 px-7 md:px-9 py-3 bg-primary hover:bg-primary-dull transition rounded text-white md:hidden'
        >
          Shop Now
          <img className='transition group-hover:translate-x-1 w-4' src={assets.white_arrow_icon} alt="arrow" />
        </Link>

        {/* Desktop Button */}
        <Link
          to="/products"
          className='group hidden md:flex items-center gap-2 px-7 md:px-9 py-3 bg-white text-black hover:bg-gray-100 transition rounded'
        >
          Explore other deals
          <img className='transition group-hover:translate-x-1 w-4' src={assets.black_arrow_icon} alt="arrow" />
        </Link>
      </div>
    </div>
  )
}

export default Banner
 