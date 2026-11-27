import React from 'react'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import gsap from 'gsap'
import {ScrollTrigger} from "gsap/all"


gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main>
      <Navbar/>
      <HomePage/>
      <div className='h-screen bg-yellow-5000'>
hhh
      </div>
    </main>
  )
}

export default App
