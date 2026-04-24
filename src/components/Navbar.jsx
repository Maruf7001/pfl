import React from 'react'
import { NavLink } from 'react-router-dom'
import img2 from '../assets/images/moon.png'


const Navbar = () => {


  
  return (
    <nav>

 

    <div className='gap-6'>
     
      <div className='flex justify-center lg:gap-60 md:gap-30'>

       <h1 className='mt-6 font-extrabold text-4xl animate-pulse flex'>Maruf <p className='h-3 w-3 rounded-full bg-red-600'></p></h1>
          
         <div className='gap-6 border border-gray-600 rounded-full px-6 py-1 mt-1.5 bg-gray-100'>

<ul className='flex gap-6 mt-2'>
            <NavLink to='/'><p>Home</p></NavLink>
            <NavLink to='/about'><p>About Me</p></NavLink>
            <NavLink to='/services'><p>Services</p></NavLink>
            <NavLink to='/mywork'><p>My Work</p></NavLink>
            <NavLink to='/contact'><p>Contact Me</p></NavLink>
        </ul>

         </div>

        

        <div className='flex space-x-5'>

           
        <button>
              <img src={img2} alt="" className='w-5 h-5 mt-8' />
          </button>
          
    <button className='border rounded-full px-4 py-1.5 mt-4'>Contact</button>


  
    







   
   </div>

   
    </div>
        
       


     




     


    </div>
    </nav>
  )
}

export default Navbar
