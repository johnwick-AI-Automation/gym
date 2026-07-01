import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { StatBand } from '@/components/stat-band'
import { Testimonials } from '@/components/testimonials'
import { VideoShowcase } from '@/components/video-showcase'
import { TrainerStrip } from '@/components/trainer-strip'
import { Faq } from '@/components/faq'
import { LeadForm } from '@/components/lead-form'
import { SiteFooter } from '@/components/site-footer'
import { SectionDivider } from '@/components/section-divider'
import { MobileStickyCta } from '@/components/mobile-sticky-cta'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div>
        <main>
          <Hero />
          <SectionDivider variant="glow-line" />
          <Features />
          <StatBand />
          <Testimonials />
          <VideoShowcase />
          <SectionDivider variant="wave" />
          <Faq />
          <SectionDivider variant="gradient-fade" />
          <TrainerStrip />
          <LeadForm />
        </main>
        <SiteFooter />
      </div>
      <MobileStickyCta />
    </>
  )
}
