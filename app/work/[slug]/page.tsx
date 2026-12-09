import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/home/cta-band'
import {
  NextProject,
  ProjectBeforeAfter,
  ProjectIntro,
  ProjectPhotos,
  ProjectQuote,
  ProjectSpecs,
  ProjectStory,
} from '@/components/project/project-sections'
import { projects } from '@/lib/data'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: { absolute: `${project.title} | Harbour & Oak Renovations` },
    description: project.summary,
    openGraph: { images: [project.images.cover.src] },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <ProjectIntro project={project} />
      <ProjectStory project={project} />
      <ProjectBeforeAfter project={project} />
      <ProjectPhotos project={project} />
      <ProjectSpecs project={project} />
      <ProjectQuote project={project} />
      <NextProject project={next} />
      <CtaBand />
    </>
  )
}
