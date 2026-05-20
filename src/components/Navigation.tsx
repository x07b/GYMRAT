import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '@/utils/cn'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <nav className='fixed top-0 left-0 right-0 z-50 glass backdrop-blur-md'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          <Link to='/' className='flex items-center gap-2 font-bold text-2xl gradient-text'>
            ⚡ GainAI
          </Link>

          {/* Desktop menu */}
          <div className='hidden md:flex items-center gap-8'>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className='text-text-secondary hover:text-text-primary transition-smooth'
              >
                {link.label}
              </a>
            ))}
            <Link
              to='/signin'
              className='px-6 py-2 rounded-lg text-text-primary hover:bg-slate-100 transition-smooth'
            >
              Sign In
            </Link>
            <Link
              to='/signup'
              className='gradient-button text-white px-6 py-2 rounded-lg transition-smooth'
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className='md:hidden p-2'
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className='md:hidden pb-4 space-y-2'>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className='block px-4 py-2 text-text-secondary hover:text-text-primary'
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className='flex gap-2 px-4 pt-2'>
              <Link to='/signin' className='flex-1 px-4 py-2 rounded-lg text-center text-text-primary hover:bg-slate-100'>
                Sign In
              </Link>
              <Link to='/signup' className='flex-1 gradient-button text-white px-4 py-2 rounded-lg text-center'>
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
