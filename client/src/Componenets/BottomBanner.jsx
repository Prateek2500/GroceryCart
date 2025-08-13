import React from 'react'
import { assets, features } from '../assets/assets'

const BottomBanner = () => {
  return (
    <div className='relative mt-24'>
      <img 
        src={assets.bottom_banner_image} 
        alt="bottom banner image" 
        className='w-full hidden md:block' 
        onError={(e) => e.target.src = '/path/to/default-image.jpg'} // Optional fallback
      />
      <img 
        src={assets.bottom_banner_image_sm} 
        alt="bottom banner image" 
        className='w-full md:hidden' 
        onError={(e) => e.target.src = '/path/to/default-image.jpg'} // Optional fallback
      />

      <div className='absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24 gap-8'>
        <div className='text-center md:text-right'>
            <h1 className='text-2xl md:text-3xl font-bold text-primary mb-8'>
                Best Products
            </h1>
            {features.map((feature) => (
                <div key={feature.id} className='flex items-center gap-3 mt-6'>
                    <img 
                      src={feature.icon} 
                      alt={feature.title} 
                      className='md:w-12 w-10' 
                    />
                    <div className='flex flex-col'>
                      <h3 className='text-lg gap-3 md:text-xl font-semibold'>{feature.title}</h3>
                      <p className='text-gray text-sm md:text-base'>{feature.description}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default BottomBanner
