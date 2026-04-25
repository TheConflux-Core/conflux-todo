'use client'

// Priority badge with glowing accent based on priority level
import { cn } from '@/lib/utils'

interface PriorityBadgeProps {
  priority: 1 | 2 | 3 // low, medium, high
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export function PriorityBadge({ priority, size = 'md', showLabel = false, className }: PriorityBadgeProps) {
  const config = {
    1: {
      label: 'Low',
      color: 'bg-plasma-cyan/20 text-plasma-cyan border-plasma-cyan/40',
      shadow: 'shadow-[0_0_10px_rgba(0,245,255,0.3)]',
    },
    2: {
      label: 'Medium',
      color: 'bg-plasma-amber/20 text-plasma-amber border-plasma-amber/40',
      shadow: 'shadow-[0_0_10px_rgba(255,184,108,0.3)]',
    },
    3: {
      label: 'High',
      color: 'bg-plasma-magenta/20 text-plasma-magenta border-plasma-magenta/40',
      shadow: 'shadow-[0_0_10px_rgba(255,0,255,0.3)]',
    },
  }

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  }

  const style = config[priority]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm font-mono uppercase tracking-wider',
        style.color,
        style.shadow,
        sizes[size],
        'transition-all duration-300 hover:scale-105',
        className
      )}
    >
      {/* Priority indicator dots */}
      <span
        className={cn(
          'rounded-full transition-colors',
          size === 'sm' ? 'w-1.5 h-1.5' : size === 'md' ? 'w-2 h-2' : 'w-2.5 h-2.5'
        )}
        style={{
          background: `currentColor`,
          boxShadow: `0 0 6px currentColor`,
        }}
      />
      {showLabel && <span>{style.label}</span>}
    </span>
  )
}
