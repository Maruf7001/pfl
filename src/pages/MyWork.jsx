import React from 'react'
import arrow from '../assets/images/arrown.jpg'

const MyWork = () => {
  return (
    <div>
       <div className='grid items-center justify-center'>
               <p className='ml-65 font-serif'>My portfolio</p>
            <h1 className='font-extrabold text-2xl ml-53'>My latest work</h1>
            <p className=''>Welcome to my web development portfolio!Explore a collection of projects showcasing my <br /><span className='flex justify-center items-center'>exparties in full-stack development</span></p>
             </div>
      <div className='flex gap-40 items-center justify-center mt-30'>
      
      <div className='h-50 w-50 border rounded-3xl border-black '>
        <img src="" alt="" className='border rounded-3xl' />
       <h1 className='grid justify-center font-semibold mt-3.5'></h1>
      </div>
      <div className='h-50 w-50 border rounded-3xl border-black '>
        <img src="" alt="" className='border rounded-3xl'/>
        <h1 className='grid justify-center font-semibold mt-0.5'></h1>
      </div>
      <div className='h-50 w-50 border rounded-3xl border-black '>
        <img src="" alt="" className='border rounded-3xl'/>
        <h1 className='grid justify-center font-semibold mt-3.5'></h1>
      </div>
      
      </div>


<div className='flex justify-center items-center'>
  
   <button className='hover:bg-blue-700  gap-3 h-10 w-48 border rounded-full border-black px-5 py-2 mt-12 flex'>
    
    <div className='flex ml-5 gap-2.5'>

   <p className=''>Show more</p>
     <span><img src={arrow} alt="" className='h-5 mt-1' /></span>


    </div>
    </button>
</div>


<br /><br />
      
    </div>
  )
}

export default MyWork
