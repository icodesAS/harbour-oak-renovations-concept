import type { Metadata } from 'next'
import { Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact/contact-form'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { company, contactPage } from '@/lib/data'

export const metadata: Metadata = {
  title: { absolute: 'Contact | Harbour & Oak Renovations' },
  description: `Request a free renovation quote on the Sunshine Coast or call ${company.phone}. Dan or Priya replies within one business day.`,
}

export default function ContactPage() {
  return (
    <Section theme="light" aria-labelledby="contact-title" className="pt-16 md:pt-24">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-6">
          <h1 id="contact-title" className="type-h1 text-balance">
            {contactPage.title}
          </h1>
          <p className="type-body text-pretty text-muted-on-light">{contactPage.intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside aria-label="Contact details and next steps" className="flex flex-col gap-10 lg:col-span-5">
            <div className="flex flex-col gap-4 border-t border-line-light pt-8">
              <h2 className="type-h3">Direct contact</h2>
              <dl className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <dt className="font-display text-sm text-muted-on-light">Phone</dt>
                  <dd>
                    <a
                      href={company.phoneHref}
                      className="inline-flex min-h-12 items-center gap-2 rounded-sm font-display text-lg font-semibold text-accent-on-light underline-offset-[6px] hover:underline"
                    >
                      <Phone aria-hidden="true" className="size-4 shrink-0" />
                      {company.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-display text-sm text-muted-on-light">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${company.email}`}
                      className="inline-flex min-h-12 items-center rounded-sm font-display text-lg font-semibold text-accent-on-light underline-offset-[6px] hover:underline"
                    >
                      {company.email}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-display text-sm text-muted-on-light">Workshop</dt>
                  <dd className="font-display text-base font-medium">{company.address}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-display text-sm text-muted-on-light">Hours</dt>
                  <dd className="font-display text-base font-medium">{company.hours}</dd>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-photo border border-line-light bg-bg-dark">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
              <img
                src={contactPage.mapImage.src}
                alt={contactPage.mapImage.alt}
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-4 border-t border-line-light pt-8">
              <h2 className="type-h3">{contactPage.nextStepsHeading}</h2>
              <ol className="flex flex-col divide-y divide-line-light border-y border-line-light">
                {contactPage.nextSteps.map((step) => (
                  <li key={step.title} className="flex flex-col gap-1.5 py-5">
                    <h3 className="font-display text-base font-semibold">{step.title}</h3>
                    <p className="font-body text-base leading-relaxed text-pretty text-muted-on-light">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  )
}
