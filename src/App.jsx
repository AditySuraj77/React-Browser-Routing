import { useState } from 'react'
import './index.css'
import Navbar from './Components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import { Route, Routes } from 'react-router-dom'
import NotFound from './pages/NotFound'
import Phones from './pages/Phones'
import Appliance from './pages/Appliances'
import Dashboard from './pages/Dashboard'
import Dashboarddetails from './pages/Dashboarddetails'
import Navbar2 from './Components/Navbar2'

function App() {

  return (
    <>
      <Navbar />
      <Navbar2 />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/dashboard/:id' element={<Dashboarddetails />} />

        <Route path='/services' element={<Services />}>
          <Route path='phones' element={<Phones />} />
          <Route path='appliance' element={<Appliance />} />
        </Route>

        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<NotFound />} />
      </Routes >
    </>
  )
}

export default App
