'use client'

import { useEffect, useRef } from 'react'
import type { ProcessStep } from '@/lib/data'

type TimelineProps = { steps: ProcessStep[] }

export function Timeline({ steps }: TimelineProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const list = listRef.current
    const line = lineRef.current
    if (!list || !line) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) {
      line.style.transform = 'scaleY(1)'
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = list.getBoundingClientRect()
      const anchor = window.innerHeight * 0.6
      const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height))
      line.style.transform = `scaleY(${progress})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <ol ref={listRef} className="relative flex flex-col">
      <span aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-px bg-line-dark" />
      <span
        ref={lineRef}
        aria-hidden="true"
        className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-accent"
        style={{ transform: 'scaleY(0)' }}
      />
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex gap-6 pb-14 last:pb-0 md:gap-10">
          <span
            aria-hidden="true"
            className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-line-dark bg-bg-dark font-display text-sm font-semibold text-accent"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex flex-col gap-3 pt-1.5">
            <h3 className="type-h3 text-text-on-dark">
              <span className="sr-only">Step {index + 1}: </span>
              {step.title}
            </h3>
            <p className="font-display text-sm font-medium text-accent">{step.timeframe}</p>
            <p className="type-body text-muted-on-dark">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
