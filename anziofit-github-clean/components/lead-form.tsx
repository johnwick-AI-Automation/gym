'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { showToast } from '@/components/ui/toast'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? ''

type Errors = Partial<Record<'name' | 'email' | 'phone', string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

function validate(values: { name: string; email: string; phone: string }): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Inserisci il tuo nome.'
  if (!values.email.trim()) {
    errors.email = 'Inserisci la tua email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Inserisci un\'email valida.'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Inserisci il tuo numero di telefono.'
  } else if (!/^[+\d][\d\s.-]{6,}$/.test(values.phone)) {
    errors.phone = 'Inserisci un numero valido.'
  }
  return errors
}

export function LeadForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [dialogOpen, setDialogOpen] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const values = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')
    try {
      if (!WEB3FORMS_KEY) {
        await new Promise((r) => setTimeout(r, 900))
        setStatus('success')
        setDialogOpen(true)
        showToast('Richiesta inviata! Ti chiamiamo a breve.')
        form.reset()
        return
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'Nuova richiesta di visita — Anzio Fitness Club',
          from_name: 'Anzio Fitness Club',
          ...values,
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setDialogOpen(true)
      showToast('Richiesta inviata! Ti chiamiamo a breve.')
      form.reset()
    } catch {
      setStatus('error')
      showToast('Qualcosa è andato storto. Riprova tra poco.', 'error')
    }
  }

  const fields = [
    { name: 'name', label: 'Nome e cognome', type: 'text', placeholder: 'Mario Rossi', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'mario@email.com', autoComplete: 'email' },
    { name: 'phone', label: 'Telefono', type: 'tel', placeholder: '+39 333 123 4567', autoComplete: 'tel' },
  ] as const

  return (
    <section id="prova" className="section-spacing scroll-mt-28 md:scroll-mt-24 relative bg-section-warm">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <Reveal>
          <div className="glass-strong glass-border grid overflow-hidden rounded-3xl md:grid-cols-2">
            <div className="flex flex-col justify-center gap-4 bg-primary p-6 pb-8 text-primary-foreground sm:p-8 md:p-12">
              <h2 className="text-balance font-heading text-3xl font-black tracking-tight md:text-4xl">
                Lascia il tuo numero, ti chiamiamo noi
              </h2>
              <p className="text-pretty leading-relaxed text-primary-foreground/90">
                Ti contattiamo solo per fissare la visita, nel momento che preferisci.
                Niente chiamate di vendita, nessun impegno.
              </p>
              <ul className="mt-2 list-none space-y-2 p-0 text-sm font-medium">
                {['Un giro completo della palestra', 'Due chiacchiere con un trainer, con calma', 'Decidi a casa, senza pressioni'].map(
                  (item) => (
                    <li key={item} className="grid grid-cols-[1.25rem_1fr] items-start gap-x-3">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="border-t border-foreground/10 p-6 pt-9 sm:p-8 sm:pt-10 md:border-t-0 md:p-12">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {fields.map((field) => (
                  <div key={field.name} className="flex flex-col gap-1.5">
                    <label htmlFor={field.name} className="text-sm font-medium">
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                      className={cn(
                        'h-12 rounded-xl border bg-background/60 px-4 text-base outline-none transition-all duration-200',
                        'placeholder:text-muted-foreground/60',
                        'focus:border-primary focus:ring-2 focus:ring-primary/30 focus:shadow-[0_0_12px_var(--glow-primary)]',
                        errors[field.name] ? 'border-destructive' : 'border-input',
                      )}
                    />
                    {errors[field.name] && (
                      <p
                        id={`${field.name}-error`}
                        className="flex items-center gap-1 text-sm text-destructive"
                      >
                        <AlertCircle className="size-4" />
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                ))}

                {status === 'error' && (
                  <p className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    <AlertCircle className="size-4" />
                    Qualcosa è andato storto. Riprova tra poco.
                  </p>
                )}

                <Button
                  type="submit"
                  variant="glow"
                  size="lg"
                  disabled={status === 'submitting'}
                  className="h-13 text-base font-semibold disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="size-5 animate-spin" />
                      Invio in corso…
                    </>
                  ) : (
                    'Prenota la visita'
                  )}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Usiamo i tuoi dati solo per ricontattarti. Niente spam, niente
                  chiamate di vendita.
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader className="items-center text-center">
            <CheckCircle2 className="mx-auto size-14 text-primary" />
            <DialogTitle className="text-2xl">Ci siamo, grazie!</DialogTitle>
            <DialogDescription className="text-base">
              Abbiamo ricevuto i tuoi dati. Ti chiamiamo a breve per fissare la
              visita, con calma e senza impegno.
            </DialogDescription>
          </DialogHeader>
          <Button
            variant="outline"
            className="mt-4 w-full"
            onClick={() => {
              setDialogOpen(false)
              setStatus('idle')
            }}
          >
            Chiudi
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  )
}
