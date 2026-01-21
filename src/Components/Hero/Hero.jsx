import React, { useEffect, useState } from 'react'
import './Hero.css'
import hero_banner from "../../assets/Illustration.png"
// import slides from '../../assets/Hero_slide';
import slides from '../../assets/Hero_slide'

function Hero() {
    const [curr, setCurr] = useState(0);
    const [isSliding, setIsSliding] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(timer);
    }, [curr]);

    const handleNext = () => {
        setIsSliding(true);
        setTimeout(() => {
            setCurr((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
            setIsSliding(false);
        }, 800);
    }



  return (
    <div className={`hero container ${isSliding ? 'slide-out' : 'slide-in'}`}>
        <div className="hero-text">
            <h1 className="title">{slides[curr].title} <span>{slides[curr].subtitle}</span></h1>
            <h3 className="subtitle">
                {slides[curr].desc}
            </h3>
            <button>Register</button>
        </div>
        <div className="hero-banner">
            <img src={hero_banner} alt="" />
        </div>
    </div>
  )
}

export default Hero