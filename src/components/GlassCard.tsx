import React from 'react'
import { cn } from '@/utils/cn'

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
}

export function GlassCard({
  className,
  hoverable = false,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'bg-white/8 backdrop-blur-glass border border-white/8 rounded-lg shadow-glass p-6',
        hoverable && 'hover-scale cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
