import { useState } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Skills from './Skills'
import Experience from './Experience'
import Projects from './Project'
import Contact from './Contact'
import './index.css'

function App() {
  return (
    <>
    <div className="min-h-screen w-full bg-black relative">
      
      {/* Background Grid */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#000000",
          backgroundImage: `
            linear-gradient(to right, rgba(75, 85, 99, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(75, 85, 99, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content ABOVE background */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        

      </div>
      
    </div>
    <div>
    <div className="min-h-screen w-full bg-black relative overflow-hidden">
 {/* Center Spotlight Background */}
 <div
   className="absolute inset-0 z-0 pointer-events-none"
   style={{
     background: `
       radial-gradient(
         circle at center,
         rgba(255, 255, 255, 0.08) 0%,
         rgba(255, 255, 255, 0.04) 20%,
         rgba(0, 0, 0, 0.0) 60%
       )
     `,
   }}
 />
 {/* Your Content Here */}

    <Skills/>
    <Experience/>
    <Projects/>
    <Contact/>
    </div>
    </div>
    </>
  )
}

export default App