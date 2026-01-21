import React from 'react'
import './Demo.css'
import right_arrow from '../../assets/Right_g.png'

function Demo() {
  return (
    <div className='demo container'>
        <h1 className="title">
            Pellentesque suscipit fringilla libero eu.
        </h1>
        <button>Get a Demo <img src={right_arrow} /></button>
    </div>
  )
}

export default Demo