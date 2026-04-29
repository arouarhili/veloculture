import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Circuits from './components/Circuits'
import Location from './components/Location'
import Features from './components/Features'
import About from './components/About'
import Testimonials from './components/Testimonials'
import HowItWorks from './components/HowITWorks'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

const App: React.FC = () => {
  return (
    <>
      <CustomCursor /> 
      <Navbar />
      <main>
        <Hero />
        <Circuits />
        <Location />
        <Features />
        <About />
        <Testimonials />
        <HowItWorks />
      </main>
      <Footer />
    </>
  )
}

export default App