'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useId, useRef, useState } from 'react'
import type { SiteImage } from '@/lib/data'

type BeforeAfterProps = {
  before: SiteImage
  after: SiteImage
  ratio?: string
  label?: string
}

export function BeforeAfter({ before, after, ratio = '3 / 2', label = 'Before and after comparison' }: BeforeAfterProps) {
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const inputId = useId()

  const setFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current
    if (!frame) return
    const rect = frame.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  return (
    <div
      ref={frameRef}
      className="group/ba relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-photo bg-surface-dark"
      style={{ aspectRatio: ratio }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        setDragging(true)
        setFromClientX(e.clientX)
      }}
      onPointerMove={(e) => {
        if (dragging) setFromClientX(e.clientX)
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img
        src={after.src}
        alt={`After: ${after.alt}`}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 size-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img
          src={before.src}
          alt={`Before: ${before.alt}`}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-bg-dark px-4 py-2 font-display text-sm font-semibold text-text-on-dark">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-bg-dark px-4 py-2 font-display text-sm font-semibold text-text-on-dark">
        After
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-text-on-dark"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-bg-dark outline-offset-[3px] group-has-[input:focus-visible]/ba:outline-2 group-has-[input:focus-visible]/ba:outline-accent">
          <ChevronLeft className="size-4" />
          <ChevronRight className="size-4" />
        </span>
      </div>

      <label htmlFor={inputId} className="sr-only">
        {label}. Use the left and right arrow keys to move the divider.
      </label>
      <input
        id={inputId}
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% before image shown`}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="pointer-events-none absolute inset-0 size-full opacity-0 focus-visible:outline-none"
      />
    </div>
  )
}
