import React, { useEffect, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { heroVideo, smallHeroVideo } from '../utils'

const Hero = () => {
  const [videoSrc, setVideoSrc] = useState(window.innerWidth < 760 ? smallHeroVideo : heroVideo)
  const handleSrcSet = () => {
    if(window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo)
    } else {
      setVideoSrc(heroVideo)
    }
  }
  useEffect(() => {
    window.addEventListener('resize', handleSrcSet);
    return () => {
      window.removeEventListener('resize', handleSrcSet)
    }
  }, [])

  useGSAP(() => {
    gsap.to('#hero', { opacity: 1, y :90, delay: 2 })
    gsap.to('#cta', { opacity: 1, y: -150, delay: 3 })
  }, [])

  return (
    <section className='w-full h-[60%] bg-black relative'>
      <div className="w-full h-[60%] flex-center flex-col mt-3">
      <p id="hero" className='hero-title'>
          iPhone 16 Pro
        </p>
        <div className="md:w-10/12 w-9/12 pt-1 mt-1">
        <video
            autoPlay
            muted
            playsInline={true}
            key={videoSrc}
            className="w-full h-[60%] object-cover pointer-events-none "
            onEnded={() => setVideoSrc(videoSrc)}
          >
            <source src={videoSrc} type='video/mp4'/> 
          </video>
        </div>
      </div>
      <div id='cta' className='flex flex-col items-center opacity-0 translate-y-20'>
        <a href="#highlights" className='btn'>Buy</a>
        <p className='font-normal text-xl'>From ₹119900.00</p>
        <p className='font-normal text-xl text-gray-100'>Apple intelligence available now in US English</p>
      </div>
    </section>
  )
}

export default Hero 