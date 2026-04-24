import React from 'react'
import pic from '../assets/images/mypic.jpeg'
import code from '../assets/images/coding sign.jpg'
import edu from '../assets/images/edu sign.png'
import project from '../assets/images/Project sign.webp'
import vscode from '../assets/images/vscode.png'
import git from '../assets/images/git.png'

const About = () => {
  return (
    <div>
      <div>

<p className='flex justify-center font-serif'>Introduction</p>
      <h1 className='flex justify-center text-2xl font-extrabold'>About me</h1> 

      <div className='flex gap-10'>

    <img src={pic} alt="" className='h-55 w-55 rounded-md ml-15 mt-25'/> 
      
         <div className='flex'>

<p className='mt-18 mr-2'>I am an experienced fullstack developer.I have had the 
        privilege of collaborating with prestigious organizations,
        contributing to their success and growth.I am always ready
        to serve you </p> 

         </div>
   

 <div className='transform -translate-x-52 translate-y-50 flex gap-1.5'>
        <div className='h-40 w-50 bg-white transform -translate-x-35 border-2 rounded-md  border-black'>
             
         <img src={code} alt="" className='h-6 border rounded-md'/>
         

          <h1 className='mt-8 ml-3 font-bold'>Language</h1>
          <p className='ml-3'>HTML,Tailwindcss,<br />JavaScript,React,Express,<br />NextJs</p>

             
          
        </div>
        <div className='h-40 w-50 bg-white border-2 rounded-md  border-black'>

        <img src={edu} alt="" className='h-6'/>

        <h1 className='mt-15 ml-3 font-bold'>Education</h1>
         
         <p className='ml-3'>B.SC in Applied Mathematics</p>







        </div>
        <div className='h-40 w-50 bg-white transform translate-x-50 border-2 rounded-md  border-black'>


            <img src={project} alt="" className='h-20 w-20 ' />

         <h1 className=' ml-3 font-bold'>Projects</h1>
         
         <p className='ml-3'>Built more than 10 projects</p>



        </div>

        
          </div>
        

      </div>
      

      </div>


     <div className='flex gap-2.5'>
       <h1 className='ml-85 mt-23'>Tools I use</h1>
      <img src={vscode} alt="" className='h-15 w-15 mt-17' />
      <img src={git} alt="" className='h-15 w-15 mt-17'/>
     </div>
     
      
    
    </div>
  )
}

export default About
