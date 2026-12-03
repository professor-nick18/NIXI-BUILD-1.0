import React from 'react'
import Navbar from './Component/nav'
import HomePage from './Component/home'
import TechnologiesPage from './Component/technologies'
import AboutPage from './Component/About'
import ContactPage from './Component/contact'

const App = () => {
  return (
    <>
    <Navbar/>
    <HomePage/>
    <TechnologiesPage/>
    <AboutPage/>
    <ContactPage/>
    </>
  )
}

export default App