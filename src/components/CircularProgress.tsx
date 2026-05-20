import React, { useEffect, useState } from 'react'

interface CircularProgressProps {
  percentage: number
  size?: 'sm' | 'md' | 'lg'
  label?: string
  value?: string | number
  color?: string
}

export function CircularProgress({
  percentage,
  size = 'md',
  label,
  value,
  color = 'url(#gradient)',
}: CircularProgressProps) {
  const [animatedPercentage, setAnimatedPercentage] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedPercentage(percentage), 100)
    return () => clearTimeout(timer)
  }, [percentage])

  const sizeMap = { sm: 80, md: 120, lg: 160 }
  const radius = sizeMap[size] / 2 - 8
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference

  return (
    <div className='flex flex-col items-center gap-2'>
      <svg
        width={sizeMap[size]}
        height={sizeMap[size]}
        className='transform -rotate-90'
      >
        <defs>
          <linearGradient id='gradient' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' stopColor='#007AFF' />
            <stop offset='100%' stopColor='#7C3AED' />
          </linearGradient>
        </defs>
        <circle
          cx={sizeMap[size] / 2}
          cy={sizeMap[size] / 2}
          r={radius}
          fill='none'
          stroke='#ffffff20'
          strokeWidth='6'
        />
        <circle
          cx={sizeMap[size] / 2}
          cy={sizeMap[size] / 2}
          r={radius}
          fill='none'
          stroke={color}
          strokeWidth='6'
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap='round'
          className='transition-all duration-1000 ease-out'
        />
      </svg>
      {value && (
        <span className='text-2xl font-bold text-text-primary'>{value}</span>
      )}
      {label && <span className='text-sm text-text-secondary'>{label}</span>}
    </div>
  )
}
