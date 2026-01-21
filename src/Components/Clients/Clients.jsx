import React from 'react'
import './Clients.css'
import logo_1 from '../../assets/Logo (1).png'
import logo_2 from '../../assets/Logo (2).png'
import logo_3 from '../../assets/Logo (3).png'
import logo_4 from '../../assets/Logo (4).png'
import logo_5 from '../../assets/Logo (5).png'
import logo_6 from '../../assets/Logo (6).png'
import logo_7 from '../../assets/Logo (7).png'

function Clients() {
  return (
    <div className='clients container'>
        <div className="title">
            <h1>Our Clients</h1>
            <h3>We have been working with some fortune 500+ clients</h3>
        </div>
        <div className="multi-clients">
            <div className="client">
                <img src={logo_1} alt="" />
            </div>
            <div className="client">
                <img src={logo_2} alt="" />
            </div>
            <div className="client">
                <img src={logo_3} alt="" />
            </div>
            <div className="client">
                <img src={logo_4} alt="" />
            </div>
            <div className="client">
                <img src={logo_5} alt="" />
            </div>
            <div className="client">
                <img src={logo_6} alt="" />
            </div>
            <div className="client">
                <img src={logo_7} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Clients