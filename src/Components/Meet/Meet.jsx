import React from 'react'
import './Meet.css'
import meet_banner from '../../assets/image 9.png'
import customer_1 from '../../assets/Logo (8).png'
import customer_2 from '../../assets/Logo (9).png'
import customer_3 from '../../assets/Logo (10).png'
import customer_4 from '../../assets/Logo (11).png'
import customer_5 from '../../assets/Logo (12).png'
import customer_6 from '../../assets/Logo (13).png'
import right_arrow from '../../assets/Right.png'

function Meet() {
  return (
    <div className='meet container'>
        <div className="meet-banner">
            <img src={meet_banner} alt="" />
        </div>
        <div className="meet-about">
            <p>Maecenas dignissim justo eget nulla rutrum molestie. 
                Maecenas lobortis sem dui, vel rutrum risus tincidunt 
                ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, 
                tristique quam in, <span>gravida enim. Nullam ut molestie arcu, at 
                hendrerit elit. Morbi laoreet elit at ligula molestie, nec 
                molestie mi blandit. Suspendisse cursus tellus sed augue 
                ultrices, quis tristique nulla sodales. Suspendisse eget 
                lorem eu turpis vestibulum pretium. Suspendisse potenti. 
                Quisque malesuada enim sapien,</span> vitae placerat ante feugiat 
                eget. Quisque vulputate odio neque, eget efficitur libero 
                condimentum id. Curabitur id nibh id sem dignissim finibus 
                ac sit amet magna.</p>
            <div className="user">
                <h3>Tim Smith</h3>
                <span>British Dragon Boat Racing Association</span>
            </div>
            <div className="all-customers">
                <div className="box">
                    <img src={customer_1} alt="" />
                </div>
                <div className="box">
                    <img src={customer_2} alt="" />
                </div>
                <div className="box">
                    <img src={customer_3} alt="" />
                </div>
                <div className="box">
                    <img src={customer_4} alt="" />
                </div>
                <div className="box">
                    <img src={customer_5} alt="" />
                </div>
                <div className="box">
                    <img src={customer_6} alt="" />
                </div>
                <div className="box">
                    <button>Meet all customers <img src={right_arrow} alt="" /></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Meet