import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, LogOut, Settings } from 'lucide-react'
import { cn } from '@/utils/cn'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/nutrition', label: 'Nutrition', icon: '🍎' },
  { href: '/water', label: 'Hydration', icon: '💧' },
  { href: '/workouts', label: 'Workouts', icon: '💪' },
  { href: '/progress', label: 'Progress', icon: '📈' },
  { href: '/coach', label: 'AI Coach', icon: '🤖' },
  { href: '/checkin', label: 'Check-in', icon: '✅' },
]

export function DashboardNav() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className='hidden md:fixed left-0 top-0 h-screen w-64 glass-dark p-6 flex flex-col border-r border-slate-700 overflow-y-auto'>
        <Link to='/dashboard' className='flex items-center gap-2 font-bold text-2xl gradient-text mb-8'>
          ⚡ GainAI
        </Link>

        <div className='flex-1 space-y-2'>
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth',
                location.pathname === item.href
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'text-text-secondary hover:text-white hover:bg-slate-800'
              )}
            >
              <span className='text-xl'>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </div>

        <div className='space-y-2 border-t border-slate-700 pt-4'>
          <Link
            to='/settings'
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth',
              location.pathname === '/settings'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'text-text-secondary hover:text-white hover:bg-slate-800'
            )}
          >
            <Settings size={20} />
            Settings
          </Link>
          <button className='w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-white hover:bg-slate-800 transition-smooth'>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </nav>

      {/* Mobile Header */}
      <div className='md:hidden fixed top-0 left-0 right-0 z-40 glass backdrop-blur-md border-b border-slate-700 p-4 flex items-center justify-between'>
        <Link to='/dashboard' className='flex items-center gap-2 font-bold text-xl gradient-text'>
          ⚡ GainAI
        </Link>
        <button onClick={() => setIsOpen(!isOpen)} className='p-2'>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden fixed top-16 left-0 right-0 z-30 glass-dark border-b border-slate-700 p-4 space-y-2'>
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth',
                location.pathname === item.href
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'text-text-secondary hover:text-white hover:bg-slate-800'
              )}
              onClick={() => setIsOpen(false)}
            >
              <span className='text-xl'>{item.icon}</span>
              {item.label}
            </Link>
          ))}
          <Link
            to='/settings'
            className='flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-white hover:bg-slate-800 transition-smooth'
            onClick={() => setIsOpen(false)}
          >
            <Settings size={20} />
            Settings
          </Link>
        </div>
      )}
    </>
  )
}
