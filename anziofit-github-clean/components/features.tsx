import { Smile, Users, Gauge, Clock, FileX, MapPin } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/motion/reveal'

const FEATURES = [
  {
    icon: Smile,
    title: 'Un ambiente tranquillo',
    description:
      'Gente di ogni età e livello. Nessuno ti guarda e nessuno ti giudica: alleni le tue cose in pace.',
  },
  {
    icon: Users,
    title: 'Qualcuno che ti spiega',
    description:
      'Se non hai mai iniziato, va bene così. I trainer ti mostrano tutto con calma, senza darti per scontato nulla.',
  },
  {
    icon: Gauge,
    title: 'Vai al tuo ritmo',
    description:
      'Si parte piano, con un percorso adatto a te. Nessuna gara con gli altri, solo i tuoi tempi.',
  },
  {
    icon: Clock,
    title: 'Orari comodi',
    description:
      'Aperti 7 giorni su 7. Vieni quando ti è comodo, prima o dopo il lavoro, senza pensieri.',
  },
  {
    icon: FileX,
    title: 'Senza vincoli',
    description:
      'Niente contratti lunghi da firmare. Provi con calma e decidi solo quando te la senti.',
  },
  {
    icon: MapPin,
    title: 'A due passi, ad Anzio',
    description:
      'Facile da raggiungere e facile da inserire nella tua giornata. Una scusa in meno per rimandare.',
  },
]

export function Features() {
  return (
    <section id="vantaggi" className="section-spacing relative bg-section-warm">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Come ti troverai qui
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Pensata anche per chi parte da zero
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Se l&apos;idea della palestra ti mette un po&apos; a disagio, sei nel posto
            giusto. Ecco com&apos;è davvero allenarsi qui.
          </p>
        </Reveal>

        <RevealStagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <RevealItem key={feature.title} className="h-full">
              <article className="glass group flex h-full min-h-[220px] flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:rotate-[0.5deg] hover:shadow-xl hover:shadow-primary/10 hover:ring-1 hover:ring-primary/20">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="size-6" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
