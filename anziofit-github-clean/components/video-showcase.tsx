'use client'

import { useEffect, useState } from 'react'
import { Play } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { siteConfig } from '@/lib/site-config'

export function VideoShowcase() {
  const [videoAvailable, setVideoAvailable] = useState(false)

  useEffect(() => {
    fetch(siteConfig.gymVideoSrc, { method: 'HEAD' })
      .then((res) => setVideoAvailable(res.ok))
      .catch(() => setVideoAvailable(false))
  }, [])

  return (
    <section className="relative scroll-mt-24 py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Guarda com&apos;è
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Un assaggio della palestra
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Spazi luminosi, attrezzatura curata e un&apos;atmosfera tranquilla — proprio
            come la troverai ad Anzio.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <div className="glass-strong glass-border group relative aspect-video overflow-hidden rounded-3xl">
            {videoAvailable ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={siteConfig.gymVideoPoster}
                className="size-full object-cover"
              >
                <source src={siteConfig.gymVideoSrc} type="video/mp4" />
              </video>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/50 to-background">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--primary)_0%,transparent_60%)] opacity-10" />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <div className="flex size-20 items-center justify-center rounded-full bg-primary/20 ring-2 ring-primary/40 transition-transform group-hover:scale-110">
                    <Play className="size-8 fill-primary text-primary" />
                  </div>
                  <p className="max-w-xs text-center text-sm font-medium text-muted-foreground">
                    Carica un video in{' '}
                    <code className="text-primary">public/videos/gym-walkthrough.mp4</code>{' '}
                    per mostrarlo qui
                  </p>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
