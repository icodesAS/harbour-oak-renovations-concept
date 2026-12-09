import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { featuredProjects } from '@/lib/data'
import { cn } from '@/lib/utils'

const layout = [
  { span: 'md:col-span-7', ratio: '4 / 3', sizes: '(min-width: 768px) 58vw, 100vw' },
  { span: 'md:col-span-5 md:mt-24', ratio: '4 / 5', sizes: '(min-width: 768px) 42vw, 100vw' },
  { span: 'md:col-span-5', ratio: '4 / 5', sizes: '(min-width: 768px) 42vw, 100vw' },
  { span: 'md:col-span-7 md:mt-24', ratio: '4 / 3', sizes: '(min-width: 768px) 58vw, 100vw' },
]

export function FeaturedWork() {
  return (
    <Section theme="light" className="pt-0 md:pt-0" aria-labelledby="work-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <h2 id="work-heading" className="type-h2 text-balance">
          Recent projects
        </h2>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12 md:items-start md:gap-y-20">
          {featuredProjects.map((project, i) => {
            const slot = layout[i % layout.length]
            return (
              <li key={project.slug} className={cn(slot.span)}>
                <Link href={`/work/${project.slug}`} className="group flex flex-col gap-5 rounded-photo">
                  <Photo image={project.images.cover} ratio={slot.ratio} sizes={slot.sizes} zoomOnHover />
                  <div className="flex flex-col gap-1">
                    <h3 className="type-h3 text-pretty">{project.title}</h3>
                    <p className="font-display text-[15px] text-muted-on-light">
                      {project.suburb} · {project.category} · {project.buildWeeks} weeks
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>

        <Button href="/work" variant="secondary" className="self-start text-lg text-accent-on-light">
          See all work
        </Button>
      </Container>
    </Section>
  )
}
