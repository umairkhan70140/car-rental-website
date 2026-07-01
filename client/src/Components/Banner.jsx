import React from 'react'
import { assets } from '../assets/Assets/assets'

function Banner() {
  return (
    <div className='flex flex-col m-5 md:flex-row md:items-start items-center justify-between px-8 min-md:pl-14 bg-gradient-to-r from-[#0558FE] to-[#A9CFF] max-w-6xl md:max-auto rounded-2xl overflow-hidden'>      
    <div className='text-white '>
        <h2 className='text-3xl font-medium mt-8'>Do you Own a Lxury Car?</h2>
        <p className='mt-2'>Monetize Your vehical effortlessley by Listing it on Car-Rental</p>
        <p className='max-w-130'>We take care of inssurance driver verification and secure payments - so you can earn passive income, stress-free</p>
        <button className='px-6 py-2 bg-white hover:bg-slate-100 text-blue-500 transition-all rounded-lg text-sm mt-4 cursor-pointer'>List your car?</button>
    </div>
    <img src={assets.banner_car_image} alt="" className='max-h-45 mt-10' />
    </div>
  )
}

export default Banner
