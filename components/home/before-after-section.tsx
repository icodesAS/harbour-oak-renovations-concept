import { BeforeAfter } from '@/components/ui/before-after'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { projects } from '@/lib/data'

export function BeforeAfterSection() {
  const project = projects[0]
  const { before, after } = project.images
  if (!before || !after) return null

  return (
    <Section theme="light" aria-labelledby="difference-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <h2 id="difference-heading" className="type-h2 text-balance">
          See the difference
        </h2>
        <figure className="flex flex-col gap-6">
          <BeforeAfter before={before} after={after} label={`Before and after: ${project.title}`} />
          <figcaption className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-col gap-1">
              <span className="type-h3">{project.title}</span>
              <span className="font-display text-[15px] text-muted-on-light">
                {project.buildWeeks} weeks · {project.budgetBand}
              </span>
            </div>
            <Button href={`/work/${project.slug}`} variant="secondary" className="self-start text-accent-on-light md:self-auto">
              See the project
            </Button>
          </figcaption>
        </figure>
      </Container>
    </Section>
  )
}
