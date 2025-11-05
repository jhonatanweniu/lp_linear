"use client"

import { useState, useEffect } from "react"

export default function Header() {
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`w-full z-50 transition-all ${isSticky ? "fixed top-0 bg-black border-b border-red-600" : "bg-black"}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/images/design-mode/logo%202.png"
            alt="Linear Planejados Logo"
            className="h-14 object-contain"
          />
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-8">
          <a href="#inicio" className="text-white hover:text-red-600 transition text-sm font-medium">
            Início
          </a>
          <a href="#about" className="text-white hover:text-red-600 transition text-sm font-medium">
            Sobre Nós
          </a>
          <a href="#projects" className="text-white hover:text-red-600 transition text-sm font-medium">
            Projetos
          </a>
          <a href="#testimonials" className="text-white hover:text-red-600 transition text-sm font-medium">
            Depoimentos
          </a>
          <a href="#contact" className="text-white hover:text-red-600 transition text-sm font-medium">
            Contato
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}
