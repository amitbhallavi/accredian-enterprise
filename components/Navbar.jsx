'use client'
import { useState } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Stats', href: '#stats' },
  { label: 'Clients', href: '#clients' },
  { label: 'Accredian Edge', href: '#edge' },
  { label: 'CAT', href: '#cat' },
  { label: 'How It Works', href: '#how' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Testimonials', href: '#testimonials' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">AC</span>
            </div>
            <span className="text-lg font-bold text-gray-800">accredian</span>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
                {link.label}
              </Link>
            ))}
            <Link href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded text-sm font-semibold hover:bg-blue-700 transition-colors">
              Enquire Now
            </Link>
          </div>

          <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-gray-600 text-sm font-medium" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded text-sm font-semibold text-center" onClick={() => setMenuOpen(false)}>
              Enquire Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
