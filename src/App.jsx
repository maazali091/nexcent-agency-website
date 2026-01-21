import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Clients from './Components/Clients/Clients'
import Community from './Components/Community/Community'
import Feature from './Components/Feature/Feature'
import Stats from './Components/Stats/Stats'
import SiteFooter from './Components/SiteFooter/SiteFooter'
import Meet from './Components/Meet/Meet'
import Marketing from './Components/Marketing/Marketing'
import Demo from './Components/Demo/Demo'
import Footer from './Components/Footer/Footer'

function App() {
  return (
    <div className='app'>
      <Navbar />
      <Hero />
      <Clients />
      <Community />
      <Feature />
      <Stats />
      <SiteFooter />
      <Meet />
      <Marketing />
      <Demo />
      <Footer />
    </div>
  )
}

export default App