'use client'

import { useEffect, useRef, useState } from 'react'
import type { SiteImage } from '@/lib/data'
import { cn } from '@/lib/utils'

type PhotoProps = {
  image: SiteImage
  /** CSS aspect-ratio, e.g. "4 / 3". Omit to set the ratio with responsive classes instead. */
  ratio?: string
  priority?: boolean
  reveal?: boolean
  zoomOnHover?: boolean
  sizes?: string
  className?: string
  imgClassName?: string
  children?: React.ReactNode
}

export function Photo({
  image,
  ratio,
  priority = false,
  reveal = true,
  zoomOnHover = false,
  sizes = '(min-width: 768px) 50vw, 100vw',
  className,
  imgClassName,
  children,
}: PhotoProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReveal = reveal && !priority
  const [revealed, setRevealed] = useState(!shouldReveal)

  useEffect(() => {
    if (!shouldReveal) return
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldReveal])

  return (
    <div
      ref={ref}
      data-revealed={revealed}
      className={cn(
        'relative overflow-hidden rounded-photo bg-surface-dark',
        shouldReveal && 'photo-reveal',
        className,
      )}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export with unoptimised images */}
      <img
        src={image.src}
        alt={image.alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={cn(
          'absolute inset-0 size-full object-cover',
          zoomOnHover && 'transition-transform duration-[600ms] ease-soft group-hover:scale-[1.04]',
          imgClassName,
        )}
      />
      {children}
    </div>
  )
}
