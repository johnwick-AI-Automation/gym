import { cn } from '@/lib/utils'

type AmbientBackgroundProps = {
  variant?: 'hero' | 'section'
  className?: string
  showParticles?: boolean
}

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + (i * 7.5) % 85}%`,
  top: `${10 + (i * 11) % 80}%`,
  size: 2 + (i % 3),
  delay: `${i * 0.8}s`,
  duration: `${12 + (i % 5) * 2}s`,
}))

export function AmbientBackground({
  variant = 'section',
  className,
  showParticles = true,
}: AmbientBackgroundProps) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        variant === 'hero' ? 'ambient-hero' : 'ambient-section',
        className,
      )}
      aria-hidden="true"
    >
      {showParticles && (
        <div className="hidden md:block">
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="ambient-particle absolute rounded-full bg-primary/20"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
