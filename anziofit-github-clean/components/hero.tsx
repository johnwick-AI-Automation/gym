'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useScroll, useTransform, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Star, Dumbbell, Heart, Timer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ParallaxLayer } from '@/components/motion/parallax'
import { AnimatedCounter } from '@/components/motion/animated-counter'
import { HeroStagger, HeroStaggerItem } from '@/components/motion/hero-stagger'
import { SocialProofBadge } from '@/components/social-proof-badge'
import { siteConfig } from '@/lib/site-config'

const FLOATING_ICONS = [
  { Icon: Dumbbell, className: 'left-[8%] top-[20%] md:left-[12%] md:top-[18%]', offset: 40 },
  { Icon: Heart, className: 'right-[10%] top-[30%] md:right-[15%] md:top-[25%]', offset: 60 },
  { Icon: Timer, className: 'right-[20%] bottom-[25%] md:right-[25%] md:bottom-[30%]', offset: 50 },
]

const HERO_IMAGE_CLASS =
  'object-cover max-md:object-[72%_center] md:object-[60%_center]'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {shouldReduceMotion ? (
          <Image
            src="/images/hero-gym.png"
            alt="Donna che si allena in palestra ad Anzio Fitness Club"
            fill
            priority
            sizes="100vw"
            className={HERO_IMAGE_CLASS}
          />
        ) : (
          <motion.div className="relative size-full" style={{ y: imageY }}>
            <Image
              src="/images/hero-gym.png"
              alt="Donna che si allena in palestra ad Anzio Fitness Club"
              fill
              priority
              sizes="100vw"
              className={`animate-ken-burns ${HERO_IMAGE_CLASS}`}
            />
          </motion.div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 max-md:bg-[linear-gradient(180deg,color-mix(in_oklch,var(--background)_70%,transparent)_0%,color-mix(in_oklch,var(--background)_45%,transparent)_30%,color-mix(in_oklch,var(--background)_28%,transparent)_60%,color-mix(in_oklch,var(--background)_55%,transparent)_100%)] md:bg-gradient-to-r md:from-background md:from-0% md:via-background/75 md:via-40% md:to-transparent md:to-65%"
      />

      {FLOATING_ICONS.map(({ Icon, className, offset }) => (
        <ParallaxLayer
          key={className}
          offset={offset}
          className={`absolute ${className} -z-10 hidden opacity-[0.32] md:block`}
        >
          <Icon className="size-10 text-primary md:size-14" strokeWidth={1.5} />
        </ParallaxLayer>
      ))}

      <div className="mx-auto w-full max-w-6xl px-4 pt-28 pb-16 md:px-6 md:pt-32">
        <HeroStagger className="max-w-2xl">
          <HeroStaggerItem>
            <div className="glass-subtle max-md:bg-background/50 inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-1.5 md:backdrop-blur-sm">
              <Star className="size-4 fill-primary text-primary" />
              <span className="text-sm font-medium text-primary">
                Una palestra ad Anzio, tranquilla e alla mano
              </span>
            </div>
          </HeroStaggerItem>

          <HeroStaggerItem>
            <h1 className="mt-5 text-balance font-heading text-[2rem] font-black leading-[1.08] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="text-shadow-hero">
                Una palestra dove non ti senti{' '}
              </span>
              <span className="text-primary text-shadow-hero">fuori posto</span>
            </h1>
          </HeroStaggerItem>

          <HeroStaggerItem>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground/85 md:text-lg max-md:text-foreground/90 max-md:text-shadow-body">
              Niente fretta, niente sguardi. Vieni a vedere com&apos;è, conosci chi ci
              lavora e decidi con calma se fa per te. La prima visita è gratuita e
              senza impegno.
            </p>
          </HeroStaggerItem>

          <HeroStaggerItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                variant="glow"
                size="lg"
                nativeButton={false}
                className="h-13 animate-pulse-glow px-7 text-base font-semibold max-sm:w-full max-sm:px-5 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1"
                render={<a href="#prova" />}
              >
                Prenota una visita gratuita
                <ArrowRight className="size-5" />
              </Button>
              <a
                href="#vantaggi"
                className="text-base font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline sm:ml-2"
              >
                Come funziona
              </a>
            </div>
          </HeroStaggerItem>

          <HeroStaggerItem>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-muted-foreground">
              {[
                'Staff alla mano',
                'Nessun contratto obbligatorio',
                'Aperti 7 giorni su 7',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </HeroStaggerItem>

          <HeroStaggerItem>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="glass-subtle max-md:bg-background/50 inline-flex items-baseline gap-2 rounded-xl px-4 py-3 md:backdrop-blur-sm">
                <AnimatedCounter
                  value={siteConfig.memberCount}
                  suffix="+"
                  className="text-2xl font-black text-primary"
                />
                <span className="text-sm text-muted-foreground">soci ad Anzio e dintorni</span>
              </div>
              <SocialProofBadge />
            </div>
          </HeroStaggerItem>
        </HeroStagger>
      </div>
    </section>
  )
}
