import React from 'react'
import arrows from '../assets/images/arrown.jpg'

const Contact = () => {
  return (
    <div>
      <div className='grid justify-center items-center'>
        <div className='grid justify-center'>
          <p className='ml-5'>Connect with me</p>
        <h1 className='mr-4 text-3xl font-extrabold'>Get in touch</h1>
        </div>
        <p>I'd love to hear from you!If you have any questions,comments or feedback,please use the form below.</p>
      </div>
     <br /> <br />
      <div className='flex justify-center gap-8'>
        <form  className='border h-10 w-65'>
          <input type="text" placeholder='Enter your name' className='ml-1.5 mt-1' />
          
        </form>
        <form  className='border h-10 w-65'>
          <input type="text" placeholder='Enter your email' className='ml-1.5 mt-1' />
          
        </form>
      </div>
      
      <br /> <br />

      <div className='flex justify-center'>
        
        <input type="text" placeholder='Enter your message' className='border h-60 w-4xl' />
       
      </div>

     <br /> 
     <div className='flex justify-center'>
      <button className='bg-black text-white border rounded-full px-8 py-2.5 flex'><p className='mr-1.5'>Submit now</p><img src={arrows} alt="" className='h-5 w-5 mt-1' /></button>
     </div>


     <div className='grid justify-center'>
      
        <h1 className='mt-6 font-extrabold text-4xl animate-pulse flex'>Maruf <p className='h-3 w-3 rounded-full bg-red-600'></p></h1>
      
     </div>
     
     <p className='flex justify-center'>hasib20212023@gmail.com</p>
      

      
     <br /> <br /> <br /> <br />

    </div>
  )
}

export default Contact
