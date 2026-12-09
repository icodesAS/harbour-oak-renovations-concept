import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { company, quoteHref } from '@/lib/data'

export function CtaBand() {
  return (
    <Section theme="dark" aria-labelledby="cta-heading">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-col gap-6">
          <h2 id="cta-heading" className="type-h2 text-balance">
            Tell us what you want to change.
          </h2>
          <p className="type-body text-pretty text-muted-on-dark">
            Send a few details and Dan or Priya will call you within one business day to book a free site visit.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={quoteHref}>Get a free quote</Button>
          <a
            href={company.phoneHref}
            className="inline-flex min-h-12 items-center gap-2 rounded-full font-display text-lg font-semibold underline-offset-[6px] hover:underline"
          >
            <Phone aria-hidden="true" className="size-4 text-accent" />
            {company.phone}
          </a>
        </div>
      </Container>
    </Section>
  )
}
