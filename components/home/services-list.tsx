import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { services } from '@/lib/data'

export function ServicesList() {
  return (
    <Section theme="light" surface aria-labelledby="services-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <h2 id="services-heading" className="type-h2 text-balance">
          What we build
        </h2>

        <ul className="border-t border-line-light">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-line-light">
              <Link
                href={`/services#${service.slug}`}
                className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-4 rounded-sm py-8 md:grid-cols-12 md:items-center md:py-10"
              >
                <h3 className="col-span-1 font-display text-[28px] font-semibold leading-tight tracking-tight text-balance md:col-span-4 md:text-[32px]">
                  {service.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="col-start-2 row-start-1 flex size-12 items-center justify-center rounded-full border border-line-light text-text-on-light transition-colors duration-200 group-hover:border-text-on-light md:col-span-1 md:col-start-12 md:justify-self-end"
                >
                  <ArrowRight className="size-5 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                </span>
                <div className="col-span-2 flex flex-col gap-3 md:col-span-6 md:col-start-6 md:row-start-1">
                  <p className="type-body text-pretty">{service.description}</p>
                  <p className="font-display text-[15px] text-muted-on-light">
                    Typically {service.typicalBudget} · {service.typicalWeeks}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
