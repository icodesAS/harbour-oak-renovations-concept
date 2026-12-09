import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { CtaBand } from '@/components/home/cta-band'
import { ProcessSection } from '@/components/home/process-section'
import { Accordion } from '@/components/ui/accordion'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { faqs, projects, services, servicesPage } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: { absolute: 'Services | Harbour & Oak Renovations' },
  description: servicesPage.intro,
}

export default function ServicesPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="services-page-title" className="pt-16 md:pt-24">
        <Container className="flex flex-col gap-6">
          <h1 id="services-page-title" className="type-h1 max-w-[16ch] text-balance">
            {servicesPage.title}
          </h1>
          <p className="type-body text-pretty text-muted-on-light">{servicesPage.intro}</p>
        </Container>
      </Section>

      {services.map((service, index) => {
        const isDark = index % 2 === 0
        const photoRight = index % 2 === 0
        const related = service.relatedProjectSlugs
          .map((slug) => projects.find((p) => p.slug === slug))
          .filter((p): p is (typeof projects)[number] => Boolean(p))
        const mutedText = isDark ? 'text-muted-on-dark' : 'text-muted-on-light'
        const lineBorder = isDark ? 'border-line-dark' : 'border-line-light'
        const linkColor = isDark ? 'text-accent' : 'text-accent-on-light'

        return (
          <Section
            key={service.slug}
            id={service.slug}
            theme={isDark ? 'dark' : 'light'}
            aria-labelledby={`${service.slug}-heading`}
            className="scroll-mt-[72px]"
          >
            <Container>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className={cn('lg:col-span-6', photoRight && 'lg:order-2')}>
                  <Photo
                    image={service.photo}
                    ratio="4 / 3"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>

                <div className={cn('flex flex-col gap-8 lg:col-span-6', photoRight && 'lg:order-1')}>
                  <div className="flex flex-col gap-5">
                    <h2 id={`${service.slug}-heading`} className="type-h2 text-balance">
                      {service.name}
                    </h2>
                    <p className={cn('type-body text-pretty', mutedText)}>{service.longDescription}</p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-base font-semibold">What’s included</h3>
                    <ul className={cn('grid grid-cols-1 gap-2 border-t pt-4 sm:grid-cols-2', lineBorder)}>
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 font-display text-[15px] leading-snug">
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className={cn('grid grid-cols-1 gap-6 border-y py-5 sm:grid-cols-2', lineBorder)}>
                    <div className="flex flex-col gap-1">
                      <dt className={cn('font-display text-sm', mutedText)}>Typically</dt>
                      <dd className="font-display text-lg font-semibold leading-snug">
                        {service.typicalBudget} · {service.typicalWeeks}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className={cn('font-display text-sm', mutedText)}>A good fit if…</dt>
                      <dd className="font-body text-base leading-relaxed text-pretty">{service.goodFitIf}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3">
                    <p className={cn('font-display text-sm', mutedText)}>Related projects</p>
                    <ul className="flex flex-col gap-1">
                      {related.map((project) => (
                        <li key={project.slug}>
                          <Link
                            href={`/work/${project.slug}`}
                            className={cn(
                              'group inline-flex min-h-12 items-center gap-2 rounded-sm font-display text-base font-semibold underline-offset-[6px] hover:underline',
                              linkColor,
                            )}
                          >
                            <span>{project.title}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 shrink-0 transition-transform duration-300 ease-soft group-hover:translate-x-1"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Container>
          </Section>
        )
      })}

      <Section theme="light" aria-labelledby="cost-table-heading">
        <Container className="flex flex-col gap-10 md:gap-14">
          <h2 id="cost-table-heading" className="type-h2 text-balance">
            {servicesPage.costTableHeading}
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line-light font-display text-sm text-muted-on-light">
                  <th scope="col" className="py-4 pr-6 font-semibold">
                    Service
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Typical budget
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Typical weeks
                  </th>
                  <th scope="col" className="py-4 pl-6 font-semibold">
                    What moves the price
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.slug} className="border-b border-line-light align-top">
                    <th scope="row" className="py-5 pr-6 font-display text-base font-semibold">
                      {service.name}
                    </th>
                    <td className="px-6 py-5 font-display text-base font-semibold whitespace-nowrap">
                      {service.typicalBudget}
                    </td>
                    <td className="px-6 py-5 font-display text-base whitespace-nowrap text-muted-on-light">
                      {service.typicalWeeks}
                    </td>
                    <td className="py-5 pl-6 font-body text-base leading-relaxed text-pretty text-muted-on-light">
                      {service.whatMovesPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="font-display text-base font-semibold text-text-on-light">{servicesPage.costTableNote}</p>
        </Container>
      </Section>

      <Section theme="light" surface aria-labelledby="every-job-heading">
        <Container className="flex flex-col gap-10 md:gap-14">
          <h2 id="every-job-heading" className="type-h2 text-balance">
            {servicesPage.onEveryJobHeading}
          </h2>

          <ul className="border-t border-line-light">
            {servicesPage.onEveryJob.map((line) => (
              <li
                key={line}
                className="flex items-start gap-4 border-b border-line-light py-5 font-body text-lg leading-relaxed text-pretty"
              >
                <Check aria-hidden="true" className="mt-1.5 size-5 shrink-0 text-accent-on-light" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProcessSection />

      <Section theme="light" aria-labelledby="services-faq-heading">
        <Container className="flex flex-col gap-10 md:gap-12">
          <h2 id="services-faq-heading" className="type-h2 text-balance">
            {servicesPage.faqHeading}
          </h2>
          <Accordion items={faqs} />
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
