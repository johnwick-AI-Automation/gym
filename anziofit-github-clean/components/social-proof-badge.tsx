import { Star } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export function SocialProofBadge() {
  return (
    <div className="glass-subtle max-md:bg-background/50 inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 md:backdrop-blur-sm">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`size-3.5 ${i < Math.floor(siteConfig.googleRating) ? 'fill-primary text-primary' : 'fill-primary/30 text-primary/30'}`}
          />
        ))}
      </div>
      <span className="text-sm font-semibold tabular-nums">
        {siteConfig.googleRating}
      </span>
      <span className="text-sm text-muted-foreground">
        · {siteConfig.googleReviewCount} recensioni Google
      </span>
    </div>
  )
}
