import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { termsPage } from '@/lib/data'

export const metadata: Metadata = {
  title: { absolute: 'Terms of service | Harbour & Oak Renovations' },
  description: 'Quote validity, building approvals, progress payments and QBCC warranty terms for Harbour & Oak.',
}

export default function TermsPage() {
  return (
    <Section theme="light" aria-labelledby="terms-title" className="pt-16 md:pt-24">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h1 id="terms-title" className="type-h1 text-balance">
            {termsPage.title}
          </h1>
          <p className="font-display text-sm text-muted-on-light">{termsPage.updated}</p>
        </div>

        <div className="max-w-[62ch] border-t border-line-light">
          {termsPage.sections.map((section) => (
            <section
              key={section.heading}
              aria-labelledby={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
              className="flex flex-col gap-3 border-b border-line-light py-8"
            >
              <h2
                id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                className="type-h3 text-balance"
              >
                {section.heading}
              </h2>
              <p className="type-body text-pretty text-muted-on-light">{section.body}</p>
            </section>
          ))}
        </div>

        <p className="max-w-[62ch] rounded-input border border-line-light bg-surface-light p-5 font-display text-sm leading-relaxed text-muted-on-light">
          {termsPage.demoNotice}
        </p>
      </Container>
    </Section>
  )
}
