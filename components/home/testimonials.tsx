'use client'

import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useState } from 'react'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { company, testimonials } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const total = testimonials.length
  const go = (delta: number) => setIndex((i) => (i + delta + total) % total)

  return (
    <Section theme="dark" aria-labelledby="testimonials-heading" aria-roledescription="carousel">
      <Container className="flex flex-col gap-12">
        <h2 id="testimonials-heading" className="sr-only">
          What clients say
        </h2>

        <div className="grid">
          {testimonials.map((t, i) => {
            const active = i === index
            return (
              <figure
                key={t.name}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
                aria-hidden={!active}
                inert={!active}
                className={cn(
                  'flex flex-col gap-8 transition-opacity duration-[250ms] ease-soft [grid-area:1/1]',
                  active ? 'opacity-100' : 'opacity-0',
                )}
              >
                <blockquote className="max-w-[34ch] font-display text-[26px] font-medium leading-[1.25] tracking-tight text-pretty md:text-[36px]">
                  <p>{`“${t.quote}”`}</p>
                </blockquote>
                <figcaption className="font-display text-base">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted-on-dark">, {t.suburb}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>

        <div className="flex flex-col gap-8 border-t border-line-dark pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="flex size-12 items-center justify-center rounded-full border border-line-dark transition-colors duration-200 hover:border-text-on-dark"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="flex size-12 items-center justify-center rounded-full border border-line-dark transition-colors duration-200 hover:border-text-on-dark"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
            <p aria-live="polite" className="font-display text-sm font-medium tabular-nums text-muted-on-dark">
              {index + 1} of {total}
            </p>
          </div>
          <p className="flex items-center gap-2 font-display text-[15px] text-muted-on-dark">
            <Star aria-hidden="true" className="size-4 fill-current text-accent" />
            <span>
              <span className="font-semibold text-text-on-dark">{company.googleRating}</span> from{' '}
              {company.reviewCount} Google reviews
            </span>
          </p>
        </div>
      </Container>
    </Section>
  )
}
