'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets' // Make sure this path is correct

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('top')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['top', 'about', 'projects', 'contact']
      const scrollPosition = window.scrollY + window.innerHeight / 2

      // Always highlight Home when near the top
      if (window.scrollY < 150) {
        setActiveSection('top')
        return
      }

      for (let section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const offsetTop = el.offsetTop
          const offsetHeight = el.offsetHeight
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    // Run once on mount
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (section) =>
    activeSection === section
      ? 'text-blue-600 font-semibold'
      : 'text-gray-800'

  return (
    <>
      {/* Background image */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%]">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>

      {/* Navbar */}
      <nav className="w-full fixed top-0 px-5 lg:gap-8 xl:px-[8%] py-4 flex items-center justify-between z-50 backdrop-blur-md">
        <h1 className="font-bold text-lg">Veeranarayana</h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-70">
          {[
            { id: 'top', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'projects', label: 'Projects' },
            { id: 'contact', label: 'Contact' },
          ].map(({ id, label }) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                className={`font-Ovo ${isActive(id)} transition-colors duration-300`}
              >
                {label}
              </a>
              {activeSection === id && (
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-2 h-2 bg-blue-600 rounded-full transition-all duration-300"></span>
              )}
            </li>
          ))}
        </ul>

        {/* Contact Button & Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo"
          >
            Contact
            <Image src={assets.arrow_icon} alt="" className="w-3" />
          </a>

          {/* Mobile Menu Button */}
          <button className="block md:hidden ml-3">
            <Image src={assets.menu_black} alt="" className="w-6" />
          </button>
        </div>
      </nav>
    </>
  )
}

export default Navbar


