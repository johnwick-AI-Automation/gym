'use client'

import { AnimatedCounter } from '@/components/motion/animated-counter'
import { Reveal } from '@/components/motion/reveal'
import { siteConfig } from '@/lib/site-config'

const STATS = [
  {
    label: 'soci ad Anzio',
    render: () => (
      <AnimatedCounter value={siteConfig.memberCount} suffix="+" />
    ),
  },
  {
    label: 'aperti ogni giorno',
    render: () => (
      <AnimatedCounter value={7} suffix="/7" />
    ),
  },
  {
    label: 'vincoli obbligatori',
    render: () => <span>Zero</span>,
  },
]

export function StatBand() {
  return (
    <section className="relative border-y border-border/50 bg-section-accent py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 sm:gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="font-heading text-4xl font-black text-primary md:text-5xl">
                  {stat.render()}
                </span>
                <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
