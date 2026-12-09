'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Photo } from '@/components/ui/photo'
import { projectCategories, projects, quoteHref, type Project } from '@/lib/data'
import { cn } from '@/lib/utils'

const ALL = 'all'

const chips = [
  { label: 'All', slug: ALL, count: projects.length },
  ...projectCategories.map((c) => ({
    label: c.label,
    slug: c.slug,
    count: projects.filter((p) => p.category === c.label).length,
  })),
]

function filterProjects(category: string): Project[] {
  const match = projectCategories.find((c) => c.slug === category)
  return match ? projects.filter((p) => p.category === match.label) : projects
}

function normalise(category: string | null) {
  return chips.some((c) => c.slug === category) ? (category as string) : ALL
}

type WorkBrowserViewProps = {
  category: string
  onSelect?: (slug: string) => void
  revealPhotos?: boolean
}

export function WorkBrowserView({ category, onSelect, revealPhotos = true }: WorkBrowserViewProps) {
  const visible = filterProjects(category)

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      <div className="flex flex-col gap-5">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {chips.map((chip) => {
            const active = chip.slug === category
            return (
              <button
                key={chip.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect?.(chip.slug)}
                className={cn(
                  'inline-flex min-h-12 items-center gap-2 rounded-full border px-5 font-display text-base font-semibold transition-colors duration-200 ease-soft',
                  active
                    ? 'border-accent bg-accent text-bg-dark'
                    : 'border-line-light text-text-on-light hover:border-muted-on-light',
                )}
              >
                {chip.label}
                <span className={cn('text-sm font-medium', active ? 'text-bg-dark' : 'text-muted-on-light')}>
                  {chip.count}
                </span>
              </button>
            )
          })}
        </div>
        <p aria-live="polite" className="font-display text-[15px] text-muted-on-light">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="work-fade flex flex-col items-start gap-6 border-t border-line-light pt-10">
          <p className="type-h3 text-pretty">No projects in this category yet. Tell us about yours.</p>
          <Button href={quoteHref}>Get a free quote</Button>
        </div>
      ) : (
        <ul
          key={category}
          className="work-fade grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 md:items-start md:gap-y-20"
        >
          {visible.map((project, i) => {
            const row = Math.floor(i / 2)
            const tall = (i % 2 === 1) !== (row % 2 === 1)
            return (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} className="group flex flex-col gap-5 rounded-photo">
                  <Photo
                    image={project.images.cover}
                    ratio={tall ? '4 / 5' : '4 / 3'}
                    reveal={revealPhotos}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    zoomOnHover
                  />
                  <div className="flex flex-col gap-1">
                    <h2 className="type-h3 text-pretty">{project.title}</h2>
                    <p className="font-display text-[15px] text-muted-on-light">
                      {project.suburb} · {project.category} · {project.buildWeeks} weeks
                    </p>
                    <p className="font-display text-base font-semibold">{project.budgetBand}</p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export function WorkBrowser() {
  const searchParams = useSearchParams()
  const category = normalise(searchParams.get('category'))
  const [initialCategory] = useState(category)
  const [hasFiltered, setHasFiltered] = useState(false)
  const revealPhotos = !hasFiltered && category === initialCategory

  const select = (slug: string) => {
    if (slug === category) return
    setHasFiltered(true)
    const url = slug === ALL ? '/work' : `/work?category=${slug}`
    window.history.replaceState(null, '', url)
  }

  return <WorkBrowserView category={category} onSelect={select} revealPhotos={revealPhotos} />
}
