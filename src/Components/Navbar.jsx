import React from 'react'
import {Link} from 'react-router-dom'


function Navbar() {

  return (
    <nav className="navbar"> <div className="container"> <h1 className="logo">Browser Routing</h1>

      <ul className="menu">
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/dashboard'>Dashboard</Link>
        <Link to='/services'>Services</Link>
        <Link to='/contact'>Contact Us</Link>
      </ul>

      <div className="menu-icon">☰</div>
    </div>

      <div className="mobile-menu">
        <p>Home</p>
        <p>About</p>
        <p>Services</p>
        <p>Contact</p>
      </div>
    </nav>

  );
}



export default Navbar