import React from 'react'
import './Marketing.css'
import arrow_icon from '../../assets/Right.png'

function Marketing() {
  return (
    <div className='marketing container'>
        <div className="title">
            <h1>Caring is the new marketing</h1>
            <h3>The Nextcent blog is the best place to read about
                 the latest membership insights, trends and more. 
                 See who's joining the community, read about how our community are increasing their membership income and lot's more.​</h3>
        </div>

        <div className="boxes">
            <div className="box">
                <div className="box-text">
                    <p>Creating Streamlined Safeguarding Processes with OneRen</p>
                    <button>Readmore <img src={arrow_icon} /></button>
                </div>
            </div>
            <div className="box">
                <div className="box-text">
                    <p>What are your safeguarding responsibilities and how can you manage them?</p>
                    <button>Readmore <img src={arrow_icon} /></button>
                </div>
            </div>
            <div className="box">
                <div className="box-text">
                    <p>Revamping the Membership Model with Triathlon Australia</p>
                    <button>Readmore <img src={arrow_icon} /></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Marketing