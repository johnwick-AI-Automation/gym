'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function MobileStickyCta() {
  const [heroPast, setHeroPast] = useState(false)
  const [formInView, setFormInView] = useState(false)
  const [footerInView, setFooterInView] = useState(false)

  const visible = heroPast && !formInView && !footerInView

  useEffect(() => {
    const hero = document.getElementById('top')
    const prova = document.getElementById('prova')
    const footer = document.querySelector('footer')
    if (!hero) return

    const observers: IntersectionObserver[] = []

    const heroObserver = new IntersectionObserver(
      ([entry]) => setHeroPast(!entry.isIntersecting),
      { threshold: 0.1 },
    )
    heroObserver.observe(hero)
    observers.push(heroObserver)

    if (prova) {
      const formObserver = new IntersectionObserver(
        ([entry]) => setFormInView(entry.isIntersecting),
        { threshold: 0.3 },
      )
      formObserver.observe(prova)
      observers.push(formObserver)
    }

    if (footer) {
      const footerObserver = new IntersectionObserver(
        ([entry]) => setFooterInView(entry.isIntersecting),
        { threshold: 0.1 },
      )
      footerObserver.observe(footer)
      observers.push(footerObserver)
    }

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/90 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-transform duration-300 md:hidden',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <Button
        variant="glow"
        size="lg"
        nativeButton={false}
        className="h-12 w-full text-base font-semibold animate-pulse-glow"
        render={<a href="#prova" />}
      >
        Prenota visita gratuita
        <ArrowRight className="size-5 transition-transform group-hover/button:translate-x-1" />
      </Button>
    </div>
  )
}
