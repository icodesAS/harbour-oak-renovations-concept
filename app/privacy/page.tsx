import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { privacyPage } from '@/lib/data'

export const metadata: Metadata = {
  title: { absolute: 'Privacy policy | Harbour & Oak Renovations' },
  description: 'How Harbour & Oak Renovations handles enquiry details, site visit records and warranty files.',
}

export default function PrivacyPage() {
  return (
    <Section theme="light" aria-labelledby="privacy-title" className="pt-16 md:pt-24">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h1 id="privacy-title" className="type-h1 text-balance">
            {privacyPage.title}
          </h1>
          <p className="font-display text-sm text-muted-on-light">{privacyPage.updated}</p>
        </div>

        <div className="max-w-[62ch] border-t border-line-light">
          {privacyPage.sections.map((section) => (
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
          {privacyPage.demoNotice}
        </p>
      </Container>
    </Section>
  )
}
