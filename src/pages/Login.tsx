import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { Button } from '@/components'

export function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    if (username === 'root' && password === 'root') {
      setTimeout(() => {
        localStorage.setItem('gainai_auth', 'true')
        navigate('/dashboard')
        setIsLoading(false)
      }, 600)
    } else {
      setTimeout(() => {
        setError('Invalid credentials. Use root/root')
        setIsLoading(false)
      }, 600)
    }
  }

  return (
    <div className='min-h-screen bg-black/90 relative overflow-hidden flex items-center justify-center'>
      {/* Animated background elements */}
      <div className='absolute inset-0'>
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl' />
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl' />
      </div>

      {/* Background image with overlay */}
      <div 
        className='absolute inset-0 opacity-20'
        style={{
          backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23ffffff;stop-opacity:0.03" /><stop offset="100%" style="stop-color:%23000000;stop-opacity:0.03" /></linearGradient></defs><rect fill="url(%23grad)" width="1200" height="600"/></svg>')`,
          backgroundSize: 'cover',
        }}
      />

      {/* Content */}
      <div className='relative z-10 w-full max-w-md px-4'>
        {/* Logo */}
        <div className='text-center mb-12'>
          <h1 className='text-4xl font-bold gradient-text mb-2'>GainAI</h1>
          <p className='text-text-secondary text-lg'>Your personal AI coach for muscle growth</p>
        </div>

        {/* Login Card */}
        <div className='bg-white/10 backdrop-blur-glass border border-white/10 rounded-32 p-8 shadow-glass'>
          <h2 className='text-2xl font-bold text-white mb-8 text-center'>Welcome</h2>

          <form onSubmit={handleLogin} className='space-y-6'>
            {/* Username */}
            <div>
              <label className='block text-sm font-semibold text-text-primary mb-2'>Username</label>
              <input
                type='text'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder='Enter username'
                className='w-full px-4 py-3 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-text-secondary transition-smooth'
                disabled={isLoading}
              />
            </div>

            {/* Password */}
            <div>
              <label className='block text-sm font-semibold text-text-primary mb-2'>Password</label>
              <div className='relative'>
                <input
                  type='password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder='Enter password'
                  className='w-full px-4 py-3 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder:text-text-secondary transition-smooth'
                  disabled={isLoading}
                />
                <Lock className='absolute right-4 top-1/2 transform -translate-y-1/2 text-text-secondary pointer-events-none' size={18} />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className='p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-300 text-sm'>
                {error}
              </div>
            )}

            {/* Login Button */}
            <Button
              type='submit'
              size='lg'
              className='w-full gradient-button text-white font-semibold'
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className='mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg text-center'>
            <p className='text-xs text-text-secondary mb-2'>Demo Credentials</p>
            <p className='text-sm font-mono text-text-primary'>root / root</p>
          </div>
        </div>

        {/* Footer */}
        <p className='text-center text-text-secondary text-xs mt-8'>
          This is a personal fitness application. Secure access only.
        </p>
      </div>
    </div>
  )
}
