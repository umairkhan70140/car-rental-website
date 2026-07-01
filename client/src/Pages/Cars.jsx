import React, { useState } from 'react'
import Tittle from "../Components/Tittle"
import { assets, dummyCarData } from '../assets/Assets/assets'
import CarCrads from '../Components/CarCrads'

function Cars() {
  const [input , setinput]= useState("")
  return (
    <div>
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Tittle Tittle="Avilable Cars" subTittle="Browse of our selection premium vehicals available for you next adventure"/>

        <div className='flex items-center  bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
          <img src={assets.search_icon} alt="" className='w-4.5 h-4.5 mr-2' />
          <input type="text" onClick={(e)=>setinput(e.target.value)}  className="flex-1 outline-non" value={input} placeholder='search by make model our features' />
          <img src={assets.filter_icon} alt="" className='w-4.5 h-4.5 ml-2' />
        </div>
      </div>
      <div className='p-6 md:px-16 lg:px-24 mt-10'>
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>Showing {dummyCarData.length} Cars</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {dummyCarData.map((car,index)=>(
           <div key={index}>
            <CarCrads car={car}/>
           </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Cars
