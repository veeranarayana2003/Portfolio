'use client'

import React from 'react'

const Footer = () => {
  return (
     <footer className="w-full bg-blue-100 dark:bg-blue-900 py-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-4">

        {/* Social Links */}
        <div className="flex flex-wrap gap-6 text-gray-700 dark:text-gray-300 font-medium">
          
          {/* GitHub */}
          <a
            href="https://github.com/veeranarayana"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-gray-900 dark:hover:text-white transition-colors duration-300"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg"
              alt="GitHub"
              className="w-5 h-5 invert dark:invert-0"
            />
            <span>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/vallapuneni-veeranarayana-b197a7310"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-blue-600 transition-colors duration-300"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
              alt="LinkedIn"
              className="w-5 h-5"
            />
            <span>LinkedIn</span>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/veera_chowdary179?igsh=MWZqeGp5dmszMWxmNg=="
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-pink-600 transition-colors duration-300"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
              alt="Instagram"
              className="w-5 h-5 rounded"
            />
            <span>Instagram</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-gray-600 dark:text-gray-400 text-sm text-center">
          &copy; {new Date().getFullYear()} Veeranarayana Vallapuneni. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer

