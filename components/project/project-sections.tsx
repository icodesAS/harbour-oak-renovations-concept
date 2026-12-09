import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { BeforeAfter } from '@/components/ui/before-after'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import type { Project } from '@/lib/data'
import { cn } from '@/lib/utils'
import { ProjectGallery } from './project-gallery'

export function ProjectIntro({ project }: { project: Project }) {
  const facts = [
    { label: 'Location', value: project.suburb },
    { label: 'Type', value: project.category },
    { label: 'Size', value: project.sizeLabel },
    { label: 'Build time', value: `${project.buildWeeks} weeks` },
    { label: 'Budget', value: project.budgetBand },
    { label: 'Completed', value: String(project.year) },
  ]

  return (
    <Section theme="light" aria-labelledby="project-title" className="pt-10 md:pt-16">
      <Container className="flex flex-col gap-10 md:gap-14">
        <div className="flex flex-col items-start gap-8">
          <Link
            href="/work"
            className="-ml-1 inline-flex min-h-12 items-center gap-1 rounded-full font-display text-base font-semibold text-accent-on-light underline-offset-[6px] hover:underline"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
            All work
          </Link>
          <div className="flex flex-col gap-6">
            <h1 id="project-title" className="type-h1 max-w-[18ch] text-balance">
              {project.title}
            </h1>
            <p className="type-body text-pretty text-muted-on-light">{project.summary}</p>
          </div>
        </div>

        <Photo
          image={project.images.cover}
          priority
          sizes="(min-width: 1240px) 1144px, 100vw"
          className="aspect-[4/3] md:aspect-[21/9]"
        />

        <dl className="grid grid-cols-2 border-y border-line-light md:grid-cols-6">
          {facts.map((fact, i) => (
            <div
              key={fact.label}
              className={cn(
                'flex flex-col gap-2 border-line-light py-5 pr-4 md:px-5',
                i % 2 === 1 && 'border-l pl-4',
                i >= 2 && 'border-t md:border-t-0',
                i > 0 && 'md:border-l',
                i === 0 && 'md:pl-0',
              )}
            >
              <dt className="font-display text-sm text-muted-on-light">{fact.label}</dt>
              <dd className="font-display text-lg font-semibold leading-snug text-pretty">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  )
}

export function ProjectStory({ project }: { project: Project }) {
  const blocks = [
    { heading: 'The brief', paragraphs: [project.challenge] },
    { heading: 'What we did', paragraphs: project.approach },
    { heading: 'The result', paragraphs: [project.result] },
  ]

  return (
    <Section theme="light" surface aria-label="Project story">
      <Container className="flex flex-col">
        {blocks.map((block, i) => (
          <div
            key={block.heading}
            className={cn(
              'grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-6 md:py-14',
              i > 0 && 'border-t border-line-light',
              i === 0 && 'pt-0 md:pt-0',
              i === blocks.length - 1 && 'pb-0 md:pb-0',
            )}
          >
            <h2 className="type-h3 md:col-span-4">{block.heading}</h2>
            <div className="flex flex-col gap-5 md:col-span-8">
              {block.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="type-body text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}
      </Container>
    </Section>
  )
}

export function ProjectBeforeAfter({ project }: { project: Project }) {
  const { before, after } = project.images
  if (!before || !after) return null
  return (
    <Section theme="dark" aria-labelledby="ba-heading">
      <Container className="flex flex-col gap-10 md:gap-14">
        <div className="flex flex-col gap-4">
          <h2 id="ba-heading" className="type-h2 text-balance">
            Before and after
          </h2>
          <p className="type-body text-pretty text-muted-on-dark">
            Drag the divider, or focus it and use the arrow keys, to compare the room before and after the{' '}
            {project.buildWeeks}-week build.
          </p>
        </div>
        <BeforeAfter before={before} after={after} label={`${project.title}: before and after`} />
      </Container>
    </Section>
  )
}

export function ProjectPhotos({ project }: { project: Project }) {
  return (
    <Section theme="light" aria-labelledby="gallery-heading">
      <Container className="flex flex-col gap-10 md:gap-14">
        <h2 id="gallery-heading" className="type-h2 text-balance">
          Photos from handover
        </h2>
        <ProjectGallery photos={project.images.gallery} title={project.title} />
      </Container>
    </Section>
  )
}

export function ProjectSpecs({ project }: { project: Project }) {
  return (
    <Section theme="light" surface aria-labelledby="specs-heading">
      <Container className="flex flex-col gap-10 md:gap-14">
        <h2 id="specs-heading" className="type-h2 text-balance">
          Materials and specs
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
          {project.specs.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-t border-line-light py-5"
            >
              <dt className="font-display text-base text-muted-on-light">{spec.label}</dt>
              <dd className="font-display text-lg font-semibold leading-snug text-pretty">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  )
}

export function ProjectQuote({ project }: { project: Project }) {
  return (
    <Section theme="dark" aria-label="Client quote">
      <Container>
        <figure className="flex max-w-4xl flex-col gap-8">
          <blockquote>
            <p className="font-display text-[clamp(26px,3.4vw,44px)] font-medium leading-[1.2] tracking-[-0.015em] text-pretty">
              {`“${project.quote.text}”`}
            </p>
          </blockquote>
          <figcaption className="font-display text-base">
            <span className="font-semibold">{project.quote.name}</span>
            <span className="text-muted-on-dark">, {project.quote.suburb}</span>
          </figcaption>
        </figure>
      </Container>
    </Section>
  )
}

export function NextProject({ project }: { project: Project }) {
  return (
    <Section theme="light" aria-labelledby="next-heading">
      <Container>
        <Link href={`/work/${project.slug}`} className="group flex flex-col gap-6 rounded-photo">
          <Photo
            image={project.images.cover}
            zoomOnHover
            sizes="(min-width: 1240px) 1144px, 100vw"
            className="aspect-[4/3] md:aspect-[21/9]"
          />
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="flex flex-col gap-2">
              <p className="font-display text-base text-muted-on-light">Next project</p>
              <h2 id="next-heading" className="type-h2 max-w-[20ch] text-balance">
                {project.title}
              </h2>
            </div>
            <span className="shrink-0 font-display text-lg font-semibold text-accent-on-light underline-offset-[6px] group-hover:underline">
              See the project
            </span>
          </div>
        </Link>
      </Container>
    </Section>
  )
}
