'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

const FAQS = [
  {
    q: 'Non ho mai messo piede in una palestra. È un problema?',
    a: 'No, è normalissimo ed è il caso di tante persone che iniziano qui. Ti accompagniamo noi: ti mostriamo gli spazi, come funzionano gli attrezzi e da dove partire, con calma.',
  },
  {
    q: 'Posso solo venire a vedere, prima di decidere?',
    a: 'Certo. Puoi passare a fare un giro, conoscere lo staff e vedere com\'è l\'ambiente. Nessuno ti chiede di iscriverti sul momento.',
  },
  {
    q: 'La prima visita è davvero senza impegno?',
    a: 'Sì. La visita è gratuita e senza obblighi: niente iscrizione, niente dati di pagamento. Decidi con calma, a casa, se fa per te.',
  },
  {
    q: 'Devo firmare un contratto lungo?',
    a: 'No. Le formule sono flessibili e puoi sospendere quando ti serve, ad esempio per una vacanza o un imprevisto. Niente vincoli che ti mettono ansia.',
  },
  {
    q: 'Servono esperienza o attrezzatura particolare?',
    a: 'No. Ti basta presentarti con abbigliamento comodo. Al resto pensiamo noi, mostrandoti tutto passo dopo passo.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-spacing relative">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Domande frequenti
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Hai dei dubbi? Te li chiariamo
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col gap-3">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <Reveal key={item.q} delay={index * 0.05}>
                <div className={cn(
                  'glass overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/5',
                  isOpen && 'bg-primary/5 ring-1 ring-primary/15',
                )}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-heading text-lg font-semibold transition-colors hover:text-primary"
                    >
                      {item.q}
                      <ChevronDown
                        className={cn(
                          'size-5 shrink-0 text-primary transition-transform duration-300',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      'grid transition-all duration-300 ease-out',
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
