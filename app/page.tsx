import { AboutIntro } from '@/components/home/about-intro'
import { AreasFaq } from '@/components/home/areas-faq'
import { BeforeAfterSection } from '@/components/home/before-after-section'
import { CtaBand } from '@/components/home/cta-band'
import { FeaturedWork } from '@/components/home/featured-work'
import { Hero } from '@/components/home/hero'
import { ProcessSection } from '@/components/home/process-section'
import { ServicesList } from '@/components/home/services-list'
import { Testimonials } from '@/components/home/testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <FeaturedWork />
      <ServicesList />
      <ProcessSection />
      <BeforeAfterSection />
      <Testimonials />
      <AreasFaq />
      <CtaBand />
    </>
  )
}
