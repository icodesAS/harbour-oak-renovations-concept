import { Accordion } from '@/components/ui/accordion'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { areas, faqs } from '@/lib/data'

export function AreasFaq() {
  return (
    <Section theme="light" aria-label="Service areas and questions">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-8 lg:col-span-4">
            <h2 className="type-h2 text-balance">Where we build</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-display text-[17px]">
              {areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-7 lg:col-start-6">
            <h2 className="type-h2 text-balance">Questions people ask</h2>
            <Accordion items={faqs} />
          </div>
        </div>
      </Container>
    </Section>
  )
}
