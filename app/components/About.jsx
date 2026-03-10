'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets' // make sure icons exist in your assets folder

const About = () => {
  const [activeCard, setActiveCard] = useState(null)

  const cards = [
    {
      title: 'Languages',
      desc: 'HTML, CSS, JavaScript, React Js, Next Js,Python',
      icon: assets.code_icon,
    },
    {
      title: 'Education',
      desc: 'B.Tech in Information Technology (2025)',
      icon: assets.edu_icon,
    },
    {
      title: 'Projects',
      desc: 'Built more than 5 full-stack web projects',
      icon: assets.project_icon,
    },
  ]

  return (
    <section id="about" className="w-full px-[12%] py-20 scroll-mt-20 bg-gradient-to-b from-white to-gray-50">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-Ovo mb-2">About Me</h2>
        <h4 className="text-lg text-gray-600 font-Ovo">Introduction</h4>
      </div>

      {/* About Text */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <p className="text-lg text-gray-700 leading-relaxed font-Ovo">
          I’m a <span className="font-semibold">B.Tech (Information Technology, 2025)</span> graduate who is passionate
          about solving real-world problems with technology. I love designing and developing scalable,
          efficient, and user-friendly web applications. My journey in tech revolves around continuous
          learning, creativity, and collaboration to build meaningful digital experiences.
        </p>
      </div>

      {/* Hover Cards */}
      <div className="flex flex-wrap justify-center gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            onMouseEnter={() => setActiveCard(index)}
            onMouseLeave={() => setActiveCard(null)}
            className={`flex flex-col items-center justify-center rounded-2xl p-8 w-60 text-center shadow-md transition-all duration-300 cursor-pointer ${
              activeCard === index
                ? 'bg-blue-600 text-white scale-105 shadow-lg'
                : 'bg-white text-gray-800 hover:shadow-lg'
            }`}
          >
            <Image
              src={card.icon || '/placeholder-icon.png'}
              alt={card.title}
              width={50}
              height={50}
              className={`mb-4 transition-all duration-300 ${
                activeCard === index ? 'invert brightness-200' : ''
              }`}
              unoptimized
            />
            <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
            <p className="text-sm leading-snug">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
