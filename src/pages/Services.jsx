import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Services() {
  return (
    <>
      <div className='servicecontainer'>
        <Link to='/services/phones'>Phones</Link>
        <Link to='/services/appliance'>Appliances</Link>
      </div>
      {/*<div><h1>Services</h1></div>*/}
      <Outlet />
    </>
  )
}

export default Services