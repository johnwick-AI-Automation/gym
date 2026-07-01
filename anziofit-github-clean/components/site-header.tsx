'use client'

import { useEffect, useState } from 'react'
import { Dumbbell, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useScrollSpy } from '@/hooks/use-scroll-spy'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Vantaggi', href: '#vantaggi', id: 'vantaggi' },
  { label: 'Recensioni', href: '#recensioni', id: 'recensioni' },
  { label: 'Domande', href: '#faq', id: 'faq' },
  { label: 'Contatti', href: '#prova', id: 'prova' },
]

export function SiteHeader() {
  const [scrollDepth, setScrollDepth] = useState(0)
  const [open, setOpen] = useState(false)
  const activeId = useScrollSpy(['vantaggi', 'recensioni', 'faq', 'prova'])

  useEffect(() => {
    const onScroll = () => setScrollDepth(window.scrollY)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const glassClass =
    scrollDepth > 120
      ? 'glass-strong border-b border-foreground/5 shadow-lg shadow-black/20'
      : scrollDepth > 16
        ? 'glass-subtle border-b border-foreground/5'
        : 'bg-transparent'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        glassClass,
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Dumbbell className="size-5" />
          </span>
          <span>
            ANZIO<span className="text-primary">FIT</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'relative text-sm font-medium transition-colors',
                activeId === link.id
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {link.label}
              <span
                className={cn(
                  'absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300',
                  activeId === link.id ? 'w-full' : 'w-0 group-hover:w-full',
                )}
              />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            variant="glow"
            size="lg"
            nativeButton={false}
            className="h-11 px-5 text-sm font-semibold"
            render={<a href="#prova" />}
          >
            Prenota una visita
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-lg text-foreground md:hidden"
          aria-label={open ? 'Chiudi menu' : 'Apri menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        className={cn(
          'fixed inset-x-0 top-16 z-40 origin-top md:hidden',
          open ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <div
          className={cn(
            'glass-strong mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-4 shadow-2xl shadow-black/40 transition-all duration-300',
            open ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0',
          )}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                'rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-secondary',
                activeId === link.id && 'bg-secondary/50 text-primary',
              )}
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="glow"
            size="lg"
            nativeButton={false}
            className="mt-2 h-12 w-full text-base font-semibold"
            render={<a href="#prova" onClick={() => setOpen(false)} />}
          >
            Prenota una visita
          </Button>
        </div>
      </div>
    </header>
  )
}
