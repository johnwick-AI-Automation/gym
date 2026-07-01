import Image from 'next/image'
import { Reveal, RevealStagger, RevealItem } from '@/components/motion/reveal'
import { siteConfig } from '@/lib/site-config'

export function TrainerStrip() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Chi ti accoglie
          </span>
          <h2 className="mt-3 font-heading text-2xl font-black tracking-tight sm:text-3xl md:text-4xl">
            Persone vere, pronte ad aiutarti
          </h2>
        </Reveal>

        <RevealStagger className="mt-10 grid gap-5 sm:grid-cols-3">
          {siteConfig.trainers.map((trainer) => (
            <RevealItem key={trainer.name}>
              <article className="glass group flex flex-col items-center rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
                <Image
                  src={trainer.photo}
                  alt={trainer.name}
                  width={80}
                  height={80}
                  className="size-20 rounded-full object-cover ring-2 ring-primary/30 transition-transform group-hover:scale-105"
                />
                <h3 className="mt-4 font-heading text-lg font-bold">{trainer.name}</h3>
                <p className="text-sm font-medium text-primary">{trainer.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{trainer.message}&rdquo;
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
