import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { Button, GlassCard } from '@/components'

export function SignIn() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      navigate('/dashboard')
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4 py-12'>
      <div className='w-full max-w-md'>
        {/* Logo */}
        <Link to='/' className='flex items-center justify-center gap-2 font-bold text-3xl gradient-text mb-12'>
          ⚡ GainAI
        </Link>

        <GlassCard className='p-8'>
          <h1 className='text-3xl font-bold mb-2 text-center'>Welcome Back</h1>
          <p className='text-text-secondary text-center mb-8'>Sign in to your account to continue</p>

          <form onSubmit={handleSignIn} className='space-y-6'>
            {/* Email */}
            <div>
              <label className='block text-sm font-semibold mb-2'>Email Address</label>
              <div className='relative'>
                <Mail className='absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary' size={20} />
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='you@example.com'
                  className='w-full pl-12 pr-4 py-3 bg-white/100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className='block text-sm font-semibold mb-2'>Password</label>
              <div className='relative'>
                <Lock className='absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary' size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder='••••••••'
                  className='w-full pl-12 pr-12 py-3 bg-white/100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                  required
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-4 top-1/2 transform -translate-y-1/2 text-text-secondary'
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className='flex items-center justify-between text-sm'>
              <label className='flex items-center gap-2 cursor-pointer'>
                <input type='checkbox' className='w-4 h-4 rounded border-slate-300' />
                <span>Remember me</span>
              </label>
              <Link to='/forgot-password' className='text-blue-500 hover:text-blue-600'>
                Forgot password?
              </Link>
            </div>

            {/* Sign In Button */}
            <Button
              type='submit'
              size='lg'
              className='w-full'
              isLoading={isLoading}
            >
              Sign In
            </Button>
          </form>

          {/* Divider */}
          <div className='flex items-center gap-4 my-8'>
            <div className='flex-1 h-px bg-slate-200' />
            <span className='text-text-secondary text-sm'>Or continue with</span>
            <div className='flex-1 h-px bg-slate-200' />
          </div>

          {/* Social Buttons */}
          <div className='grid grid-cols-2 gap-4'>
            <button className='py-3 rounded-lg border border-slate-200 font-semibold hover:bg-slate-50 transition-smooth'>
              🍎 Apple
            </button>
            <button className='py-3 rounded-lg border border-slate-200 font-semibold hover:bg-slate-50 transition-smooth'>
              🔵 Google
            </button>
          </div>

          {/* Sign Up Link */}
          <p className='text-center text-text-secondary mt-8'>
            Don't have an account?{' '}
            <Link to='/signup' className='text-blue-500 font-semibold hover:text-blue-600'>
              Sign up
            </Link>
          </p>
        </GlassCard>

        {/* Footer */}
        <p className='text-center text-text-secondary text-sm mt-8'>
          By signing in, you agree to our{' '}
          <a href='#' className='text-blue-500 hover:text-blue-600'>
            Terms of Service
          </a>
          {' '}and{' '}
          <a href='#' className='text-blue-500 hover:text-blue-600'>
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}
