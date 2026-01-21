import React from 'react'
import users_icon from '../../assets/Icon (4).png'
import hands_icon from '../../assets/Icon (5).png'
import thumb_icon from '../../assets/Icon (6).png'
import wallet_icon from '../../assets/Icon (7).png'
import './Stats.css'

function Stats() {
    
  return (
    <div className='stats container'>
        <div className="stats-about">
            <h2>Helping a local</h2>
            <h2 className='clr'>Business reinvent itself</h2>
            <p>we reached here with our hard work and dedication</p>
        </div>
        <div className="stats-data">
            <div className="box">
                <img src={users_icon} alt="" />
                <div className="text">
                    <h2>2,245,341</h2>
                    <p>Members</p>
                </div>
            </div>
            <div className="box">
                <img src={hands_icon} alt="" />
                <div className="text">
                    <h2>46,328</h2>
                    <p>Clubs</p>
                </div>
            </div>
            <div className="box">
                <img src={thumb_icon} alt="" />
                <div className="text">
                    <h2>828,867</h2>
                    <p>Event Bookings</p>
                </div>
            </div>
            <div className="box">
                <img src={wallet_icon} alt="" />
                <div className="text">
                    <h2>1,926,436</h2>
                    <p>Payments</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Stats