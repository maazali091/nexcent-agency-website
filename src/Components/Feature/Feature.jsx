import React from 'react'
import feature_banner from '../../assets/Frame 35.png'
import './Feature.css'

function Feature() {
  return (
    <div className='feature container'>
        <div className="feature-banner">
            <img src={feature_banner} alt="" />
        </div>
        <div className="feature-about">
            <h1>The unseen of spending three years at Pixelgrade</h1>
            <p className="desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                 Sed sit amet justo ipsum. Sed accumsan quam vitae est varius
                  fringilla. Pellentesque placerat vestibulum lorem sed porta.
                   Nullam mattis tristique iaculis. Nullam pulvinar sit amet
                    risus pretium auctor. Etiam quis massa pulvinar, aliquam 
                    quam vitae, tempus sem. Donec elementum pulvinar odio.
            </p>
            <button>Learn More</button>
        </div>
    </div>
  )
}

export default Feature