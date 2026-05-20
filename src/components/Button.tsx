import React from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-semibold rounded-lg transition-smooth hover-scale disabled:opacity-50 disabled:cursor-not-allowed'

  const variantStyles = {
    primary: 'gradient-button text-white',
    secondary: 'bg-white/10 border border-white/20 text-white hover:bg-white/15',
    outline: 'border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10',
  }

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className='flex items-center gap-2'>
          <span className='w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin' />
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  )
}
