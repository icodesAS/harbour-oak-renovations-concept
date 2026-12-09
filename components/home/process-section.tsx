import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Timeline } from '@/components/ui/timeline'
import { processSteps } from '@/lib/data'

export function ProcessSection() {
  return (
    <Section theme="dark" id="process" aria-labelledby="process-heading" className="scroll-mt-[72px]">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-6 lg:sticky lg:top-[136px] lg:col-span-5 lg:self-start">
            <h2 id="process-heading" className="type-h2 text-balance">
              How a renovation runs with us
            </h2>
            <p className="type-body text-pretty text-muted-on-dark">
              The same six steps on every job, from a bathroom to a second storey. You get a fixed price before any
              work starts, and Callum sends a photo report every Friday until the final walk-through.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Timeline steps={processSteps} />
          </div>
        </div>
      </Container>
    </Section>
  )
}
