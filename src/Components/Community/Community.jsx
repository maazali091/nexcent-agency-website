import React from 'react'
import icon_1 from '../../assets/icon (1).png'
import icon_2 from '../../assets/icon (2).png'
import icon_3 from '../../assets/icon (3).png'
import './Community.css'

function Community() {
  return (
    <div className='community container'>
        <div className="title">
            <h1>Manage your entire community in a single system</h1>
            <h3>Who is Nextcent suitable for?</h3>
        </div>
        <div className="communities">
            <div className="single-community">
                <img src={icon_1} alt="" className="logo" />
                <h2 className="comm-title">Membership Organizations</h2>
                <p className="desc">
                    Our membership management software provides full 
                    automation of membership renewals and payments
                </p>
            </div>
            <div className="single-community">
                <img src={icon_2} alt="" className="logo" />
                <h2 className="comm-title">National Associations</h2>
                <p className="desc">
                    Our membership management software provides full 
                    automation of membership renewals and payments
                </p>
            </div>
            <div className="single-community">
                <img src={icon_3} alt="" className="logo" />
                <h2 className="comm-title">Clubs And Groups</h2>
                <p className="desc">
                    Our membership management software provides full 
                    automation of membership renewals and payments
                </p>
            </div>
        </div>
    </div>
  )
}

export default Community