import React from 'react'
import footer_logo from '../../assets/FooterLogo.png'
import './Footer.css'
import instagram_icon from '../../assets/Path_2.png'
import wheel_icon from '../../assets/Path_3.png'
import twitter_icon from '../../assets/Path_4.png'
import youtube_icon from '../../assets/Path_1.png'
import send_icon from '../../assets/Vector.png'

function Footer() {
  return (
    <div className='footer container'>
        <div className="boxes">
            <div className="box">
                <img src={footer_logo} className='footer-logo' alt="" />
                <div className="text">
                    <span>Copyright &copy; 2020 Londify UI Kit.</span>
                    <span>All rights reserved</span>
                </div>
                <div className="social-links">
                    <img src={instagram_icon} />
                    <img src={wheel_icon} />
                    <img src={twitter_icon} />
                    <img src={youtube_icon} />
                </div>
            </div>
            <div className="box">
                <h2>Company</h2>
                <ul>
                    <li><a href="">about us</a></li>
                    <li><a href="">Blog</a></li>
                    <li><a href="">Contact us</a></li>
                    <li><a href="">Pricing</a></li>
                    <li><a href="">Testimonials</a></li>
                </ul>
            </div>
            <div className="box">
                <h2>Support</h2>
                <ul>
                    <li><a href="">Help center</a></li>
                    <li><a href="">Terms of service</a></li>
                    <li><a href="">Legal</a></li>
                    <li><a href="">Privacy Policy</a></li>
                    <li><a href="">Status</a></li>
                </ul>
            </div>
            <div className="box">
                <h2>Stay up to date</h2>
                <div className="mail">
                    <input type="email" placeholder='Your email address' />
                    <img src={send_icon} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer