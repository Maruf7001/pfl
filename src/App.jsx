import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import MyWork from './pages/MyWork'
import Contact from './pages/Contact'
import { useState, useEffect } from 'react'


const App = () => {

  
 const [theme, setTheme] = useState(
  localStorage.getItem("theme") || "light"
);

useEffect(() => {
  document.documentElement.classList.remove("dark", "light");
  document.documentElement.classList.add(theme);
  localStorage.setItem("theme", theme);
}, [theme]);

const toggleTheme = () => {
  setTheme(theme === "light" ? "dark" : "light");
};



  return (
  <div className="min-h-screen bg-white dark:bg-neutral-900 transition text-black dark:text-white">

    <div className='flex items-center justify-center pt-10'>
      <button
        onClick={toggleTheme}
        className="relative w-16 h-8 rounded-full bg-gray-300 dark:bg-gray-700 transition"
      >
        <span
          className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow transition ${
            theme === "dark" ? "translate-x-8" : ""
          }`}
        />
      </button>

      <h1 className="ml-6 text-xl font-semibold text-gray-800 dark:text-white">
        {theme === "dark" ? "Dark Mode 🌙" : "Light Mode ☀️"}
      </h1>
    </div>

    <Navbar/>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/mywork' element={<MyWork/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>

  </div>
)
  
}

export default App
