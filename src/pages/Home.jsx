import React from 'react'
import img1 from '../assets/images/mypic.jpeg'



const Home = () => {
  return (
    <div className='flex justify-center'>
      
      <div>

<img src={img1} alt="" className='w-35 h-35 rounded-full mt-40' />
<p>Hi! I am Md Maruf</p>

<h1 className='font-bold text-2xl'>Fullstack Web <br /><span className='ml-4'>Developer</span></h1>
 
<p className='transform -translate-x-16'>I am a Fullstack devlper from Bangladesh</p>

<br />
<div className=''>
<button className='border rounded-full px-2 py-1 bg-black text-white transform -translate-x-7'>Contact me</button>


<button className='transform translate-x-3 border rounded-full px-2 py-1'>My resume <img src="" alt="" /></button>


</div>


      </div>
      

      
      
    </div>
  )
}

export default Home
