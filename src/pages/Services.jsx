import React from 'react'
import front from '../assets/images/Front.jpg'
import back from '../assets/images/backend.jpg'
import mern from '../assets/images/Mern.avif'



const Services = () => {
  return (
    <div>
       <div className='grid items-center justify-center'>
         <p className='ml-24 font-serif'>What I offer</p>
      <h1 className='font-extrabold text-2xl ml-18'>My services</h1>
      <p className='-ml-6.5'>I am a fullstack developer from Dhaka,Bangladesh</p>
       </div>
<div className='flex gap-40 items-center justify-center mt-30'>

<div className='h-50 w-50 border rounded-3xl border-black '>
  <img src={front} alt="" className='border rounded-3xl' />
 <h1 className='grid justify-center font-semibold mt-3.5'>Frontend <br /> Development</h1>
</div>
<div className='h-50 w-50 border rounded-3xl border-black '>
  <img src={back} alt="" className='border rounded-3xl'/>
  <h1 className='grid justify-center font-semibold mt-0.5'>Backend <br /> Development</h1>
</div>
<div className='h-50 w-50 border rounded-3xl border-black '>
  <img src={mern} alt="" className='border rounded-3xl'/>
  <h1 className='grid justify-center font-semibold mt-3.5'>Fullstack <br /> Development</h1>
</div>

</div>
       
      
    </div>
  )
}

export default Services
