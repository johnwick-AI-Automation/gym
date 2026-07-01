import { cn } from '@/lib/utils'

type SectionDividerProps = {
  variant?: 'gradient-fade' | 'wave' | 'glow-line'
  className?: string
}

export function SectionDivider({ variant = 'gradient-fade', className }: SectionDividerProps) {
  if (variant === 'wave') {
    return (
      <div className={cn('relative h-16 w-full overflow-hidden md:h-20', className)} aria-hidden="true">
        <svg
          className="absolute inset-x-0 bottom-0 w-full"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 48V24C240 0 480 0 720 24C960 48 1200 48 1440 24V48H0Z"
            fill="url(#wave-gradient)"
            fillOpacity="0.15"
          />
          <defs>
            <linearGradient id="wave-gradient" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--accent-secondary)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  if (variant === 'glow-line') {
    return (
      <div className={cn('flex justify-center py-6', className)} aria-hidden="true">
        <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-primary/60 to-transparent shadow-[0_0_12px_var(--glow-primary)]" />
      </div>
    )
  }

  return (
    <div className={cn('flex justify-center py-8', className)} aria-hidden="true">
      <div className="h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
    </div>
  )
}
