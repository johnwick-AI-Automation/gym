import { Dumbbell, MapPin, Phone, Mail, AtSign, MessageCircle, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-[calc(2.5rem+5.5rem+env(safe-area-inset-bottom,0px))] md:px-6 md:py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#top" className="flex items-center gap-2 font-heading text-lg font-bold">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Dumbbell className="size-5" />
              </span>
              <span>
                ANZIO<span className="text-primary">FIT</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Una palestra tranquilla nel cuore di Anzio. Vieni a trovarci quando
              vuoi, senza impegno.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <AtSign className="size-5" />
              </a>
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="flex size-10 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <MessageCircle className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Link utili
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li><a href="#vantaggi" className="text-foreground/80 transition-colors hover:text-primary">Vantaggi</a></li>
              <li><a href="#recensioni" className="text-foreground/80 transition-colors hover:text-primary">Recensioni</a></li>
              <li><a href="#faq" className="text-foreground/80 transition-colors hover:text-primary">Domande frequenti</a></li>
              <li><a href="#prova" className="text-foreground/80 transition-colors hover:text-primary">Prenota una visita</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Contatti
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-foreground/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  Via del Lido 12, 00042 Anzio (RM)
                  <br />
                  <a
                    href="https://maps.google.com/?q=Via+del+Lido+12,+Anzio+RM"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary transition-colors hover:underline"
                  >
                    A 5 min da Nettuno · Apri mappa
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-primary" />
                <a href="tel:+390691234567" className="transition-colors hover:text-primary">+39 06 9123 4567</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-primary" />
                <a href="mailto:info@anziofit.it" className="transition-colors hover:text-primary">info@anziofit.it</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-border pt-6 sm:flex-row sm:justify-between">
          <p className="text-center text-sm text-muted-foreground sm:text-left">
            © {new Date().getFullYear()} Anzio Fitness Club. Tutti i diritti riservati.
          </p>
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            className="gap-1.5"
            render={<a href="#top" />}
          >
            <ArrowUp className="size-4" />
            Torna su
          </Button>
        </div>
      </div>
    </footer>
  )
}
