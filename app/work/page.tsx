import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CtaBand } from '@/components/home/cta-band'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { WorkBrowser, WorkBrowserView } from '@/components/work/work-browser'

export const metadata: Metadata = {
  title: { absolute: 'Our work | Harbour & Oak Renovations' },
  description:
    'Eight recent Sunshine Coast renovation projects by Harbour & Oak, with the real budgets and timeframes.',
}

export default function WorkPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="work-title" className="pt-16 md:pt-24">
        <Container className="flex flex-col gap-12 md:gap-16">
          <div className="flex flex-col gap-6">
            <h1 id="work-title" className="type-h1 text-balance">
              Our work
            </h1>
            <p className="type-body text-pretty text-muted-on-light">
              Eight recent Sunshine Coast projects, with the real budgets and timeframes.
            </p>
          </div>
          <Suspense fallback={<WorkBrowserView category="all" />}>
            <WorkBrowser />
          </Suspense>
        </Container>
      </Section>
      <CtaBand />
    </>
  )
}
