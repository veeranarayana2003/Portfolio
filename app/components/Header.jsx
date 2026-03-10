'use client'

import React from 'react'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation'

import { assets } from '@/assets/assets'

const Header = () => {
  return (
        
    <div className='w-full h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-16'>

      {/* Left: Text Section */}
      <div className='flex-1 text-center md:text-left'>
             
        <h3 className='flex items-center justify-center md:justify-start gap-2 text-xl md:text-2xl mb-3 font-Ovo'>
          Hi! I'm Veeranarayana
          <Image src={assets.hand_icon} alt='Waving Hand' width={28} height={28} />
        </h3>

       
        <TypeAnimation
  sequence={[
    
    'B.Tech 2025 Graduate',
    1000,
    'Web Developer & Tech Enthusiast',
    1000,
    'Aspiring Software Developer',
    1000
  ]}
  wrapper="h1"
  speed={50}
  className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo"
  repeat={Infinity}
/>


        <p className='max-w-xl mt-4 font-Ovo text-base sm:text-lg mx-auto md:mx-0'>
          A 2025 B.Tech graduate passionate about software development, skilled in Python, JavaScript, and modern web technologies. Eager to contribute to innovative projects and grow as a developer.
        </p>

        <div className='flex flex-col sm:flex-row items-center gap-4 mt-6 justify-center md:justify-start'>
          <a
            href="#contact"
            className='px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2'
          >
            Contact Me
            <Image src={assets.right_arrow_white} alt='Right Arrow' width={16} height={16} />
          </a>

   <a
  href="/Veeranarayana-resume.pdf"
  download
  className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2"
>
  My Resume
  <Image src={assets.download_icon} alt="Download Icon" width={16} height={16} />
</a>


        </div>
      </div>

      {/* Right: Full-Size Profile Image */}
      <div className='flex-1 mt-8 md:mt-0 flex justify-center md:justify-end'>
        <div className='w-64 h-64 md:w-96 md:h-96 relative'>
          <Image
            src={assets.profile_img}
            alt='Profile Image'
            layout='fill'
            objectFit='cover'
            className='rounded-full shadow-lg'
          />
        </div>
      </div>
    </div>
  )
}

export default Header
