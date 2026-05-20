import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Linkedin, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className='bg-slate-50 border-t border-slate-200 mt-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          {/* Brand */}
          <div>
            <div className='font-bold text-2xl gradient-text mb-4'>⚡ GainAI</div>
            <p className='text-text-secondary text-sm'>Your AI-powered muscle and nutrition coach.</p>
          </div>

          {/* Product */}
          <div>
            <h3 className='font-semibold mb-4'>Product</h3>
            <ul className='space-y-2 text-sm text-text-secondary'>
              <li><a href='#features' className='hover:text-text-primary transition-smooth'>Features</a></li>
              <li><a href='#pricing' className='hover:text-text-primary transition-smooth'>Pricing</a></li>
              <li><Link to='/dashboard' className='hover:text-text-primary transition-smooth'>Dashboard</Link></li>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>Mobile App</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className='font-semibold mb-4'>Company</h3>
            <ul className='space-y-2 text-sm text-text-secondary'>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>About</a></li>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>Blog</a></li>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>Contact</a></li>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>Careers</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className='font-semibold mb-4'>Legal</h3>
            <ul className='space-y-2 text-sm text-text-secondary'>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>Privacy Policy</a></li>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>Terms of Service</a></li>
              <li><a href='#' className='hover:text-text-primary transition-smooth'>Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className='border-t border-slate-200 mt-8 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            <p className='text-text-secondary text-sm'>© 2024 GainAI. All rights reserved.</p>
            <div className='flex items-center gap-4'>
              <a href='#' className='text-text-secondary hover:text-text-primary transition-smooth'>
                <Mail size={20} />
              </a>
              <a href='#' className='text-text-secondary hover:text-text-primary transition-smooth'>
                <Twitter size={20} />
              </a>
              <a href='#' className='text-text-secondary hover:text-text-primary transition-smooth'>
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
