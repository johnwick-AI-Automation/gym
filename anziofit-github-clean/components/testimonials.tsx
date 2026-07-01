'use client'

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

const TESTIMONIALS = [
  {
    name: 'Giulia Ferrari',
    role: 'Iscritta da 6 mesi · Anzio',
    avatar: '/images/avatar-1.png',
    quote:
      'Avevo paura di sentirmi fuori posto. Dal primo giorno mi sono trovata a mio agio: nessuno ti guarda e nessuno ti mette fretta.',
  },
  {
    name: 'Marco Esposito',
    role: 'Iscritto da 4 mesi · Nettuno',
    avatar: '/images/avatar-2.png',
    quote:
      'Non avevo mai fatto palestra in vita mia. Mi hanno spiegato tutto con calma, senza farmi sentire l\'ultimo arrivato.',
  },
  {
    name: 'Luca Bianchi',
    role: 'Iscritto da 8 mesi · Aprilia',
    avatar: '/images/avatar-3.png',
    quote:
      'Ero passato solo per dare un\'occhiata, senza impegno. Mi sono trovato bene e sono rimasto, andando avanti ai miei tempi.',
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setActive((i) => (i + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 4500)
    return () => clearInterval(timer)
  }, [paused, next])

  const spotlight = TESTIMONIALS[active]
  const sideIndices = TESTIMONIALS.map((_, i) => i).filter((i) => i !== active)

  return (
    <section id="recensioni" className="section-spacing relative bg-section-accent">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Come si sono trovati
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Anche loro erano indecisi all&apos;inizio
          </h2>
        </Reveal>

        {/* Desktop spotlight */}
        <div
          className="mt-16 hidden md:block"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-7">
              <TestimonialCard testimonial={spotlight} featured />
            </div>
            <div className="col-span-5 flex flex-col gap-5">
              {sideIndices.map((i) => (
                <button
                  key={TESTIMONIALS[i].name}
                  type="button"
                  onClick={() => setActive(i)}
                  className="text-left"
                >
                  <TestimonialCard testimonial={TESTIMONIALS[i]} compact />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  'size-2 rounded-full transition-all',
                  i === active ? 'w-6 bg-primary' : 'bg-muted-foreground/40 hover:bg-muted-foreground/60',
                )}
                aria-label={`Vai alla recensione ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mobile carousel */}
        <div
          className="relative mt-16 md:hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={cn(
                  'transition-all duration-500 ease-out',
                  i === active
                    ? 'relative opacity-100'
                    : 'pointer-events-none absolute inset-0 opacity-0',
                )}
              >
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex size-10 items-center justify-center rounded-full glass text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Recensione precedente"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    'size-2 rounded-full transition-all',
                    i === active ? 'w-6 bg-primary' : 'bg-muted-foreground/40',
                  )}
                  aria-label={`Vai alla recensione ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="flex size-10 items-center justify-center rounded-full glass text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Recensione successiva"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Video testimonial slot */}
        <Reveal delay={0.2} className="mt-12">
          <div className="glass mx-auto max-w-2xl rounded-2xl p-6 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              Prossimamente: video testimonial di chi ha iniziato da zero ad Anzio
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function TestimonialCard({
  testimonial: t,
  featured = false,
  compact = false,
}: {
  testimonial: (typeof TESTIMONIALS)[number]
  featured?: boolean
  compact?: boolean
}) {
  return (
    <figure
      className={cn(
        'glass flex h-full flex-col rounded-2xl transition-all duration-300',
        featured ? 'p-8' : compact ? 'p-5' : 'p-6',
        'hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl hover:shadow-primary/10 hover:ring-1 hover:ring-primary/20',
        featured && 'ring-1 ring-primary/15',
      )}
    >
      <div className="flex gap-1 text-primary" aria-label="5 stelle su 5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={cn('fill-primary', featured ? 'size-5' : 'size-4')} />
        ))}
      </div>
      <blockquote
        className={cn(
          'mt-4 flex-1 text-pretty leading-relaxed text-foreground/90',
          featured ? 'text-lg' : 'text-sm',
        )}
      >
        {`"${t.quote}"`}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <Image
          src={t.avatar}
          alt={t.name}
          width={48}
          height={48}
          className={cn(
            'rounded-full object-cover ring-2 ring-primary/20',
            featured ? 'size-14' : 'size-10',
          )}
        />
        <div>
          <div className={cn('font-semibold', compact && 'text-sm')}>{t.name}</div>
          <div className="text-sm text-muted-foreground">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  )
}
