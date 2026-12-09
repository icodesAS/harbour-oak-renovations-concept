import { Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { company, heroQuote, images, quoteHref, trustFacts } from '@/lib/data'
import { cn } from '@/lib/utils'

const headlineLines = ['Renovations that finish', 'on time and feel like home.']
const clientInitials = ['MH', 'LP', 'GS', 'HK']

export function Hero() {
  return (
    <Section theme="dark" flush id="hero" aria-labelledby="hero-heading" className="pt-[120px] md:pt-[152px]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="flex flex-col gap-8 lg:col-span-6 lg:pr-6">
            <p className="inline-flex items-center gap-3 self-start rounded-full border border-line-dark px-4 py-2 font-display text-sm font-medium text-text-on-dark">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              Booking new projects from {company.bookingFrom}
            </p>

            <h1 id="hero-heading" className="type-h1 text-balance">
              {headlineLines.map((line, i) => (
                <span key={line} className="hero-line" style={{ animationDelay: `${i * 80}ms` }}>
                  {line}{' '}
                </span>
              ))}
            </h1>

            <p className="type-body text-pretty text-muted-on-dark">
              Family-run builders on the Sunshine Coast. Fixed-price quotes, a progress update every Friday, and one
              site supervisor from the first day to handover.
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={quoteHref}>Get a free quote</Button>
              <Button href="/work" variant="secondary" className="text-text-on-dark">
                See all work
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex" aria-hidden="true">
                {clientInitials.map((initials, i) => (
                  <span
                    key={initials}
                    className={cn(
                      'flex size-11 items-center justify-center rounded-full border-2 border-bg-dark bg-surface-dark font-display text-xs font-semibold text-muted-on-dark',
                      i > 0 && '-ml-3',
                    )}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <p className="font-display text-sm leading-snug text-muted-on-dark">
                <span className="font-semibold text-text-on-dark">{company.homesRenovated}+ homes</span> renovated on
                the Sunshine Coast since {company.founded}
              </p>
            </div>
          </div>

          <div className="hero-frame lg:col-span-6">
            <Photo
              image={images.heroHome}
              ratio="4 / 5"
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="max-h-[78vh] w-full lg:max-h-none"
            >
              <figure className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 rounded-photo bg-surface-dark p-5 sm:left-auto sm:max-w-[340px] md:bottom-6 md:right-6">
                <div className="flex gap-1 text-accent" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} aria-hidden="true" className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="font-body text-[16px] leading-relaxed text-text-on-dark">
                  <p>{`“${heroQuote.text}”`}</p>
                </blockquote>
                <figcaption className="font-display text-sm font-semibold text-muted-on-dark">
                  {heroQuote.name}, {heroQuote.suburb}
                </figcaption>
              </figure>
            </Photo>
          </div>
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <ul className="grid grid-cols-2 border-t border-line-dark lg:grid-cols-4">
          {trustFacts.map((fact, i) => (
            <li
              key={fact}
              className={cn(
                'flex items-center gap-3 border-line-dark px-4 py-6 font-display text-[15px] font-medium leading-snug md:px-6',
                i % 2 === 1 && 'border-l',
                i >= 2 && 'border-t lg:border-t-0',
                i === 2 && 'lg:border-l',
                i === 0 && 'pl-0 md:pl-0',
              )}
            >
              <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />
              {fact}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
