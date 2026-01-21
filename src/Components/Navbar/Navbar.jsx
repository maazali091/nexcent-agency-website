import React, { useState } from 'react'
import './Navbar.css'
import bars_icon from '../../assets/Burger.png'
import close_icon from '../../assets/Close.png'
import logo from '../../assets/Logo.png'
import arrow from '../../assets/Down.png'

function Navbar() {

  const [navbar, setNavbar] = useState(false);

  return (
    <nav className='navbar container'>
        <div className="logo">
            <img src={logo} alt="" />
        </div>
        <div className='right'>
          <ul className={`${navbar ? "open" : ""}`}>
            <img src={close_icon} className='close' onClick={() => setNavbar(false)} alt="" />
            <li><a href="#">Home</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Community</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Pricing</a></li>
          </ul>
          <button>Register Now <img src={arrow} alt="" /> </button> 
          <img src={bars_icon} onClick={() =>  setNavbar(true)} className='bars' />
        </div>
    </nav>
  )
}

export default Navbar