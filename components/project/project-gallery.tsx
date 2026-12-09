'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Photo } from '@/components/ui/photo'
import type { SiteImage } from '@/lib/data'
import { cn } from '@/lib/utils'

const slots = [
  'col-span-1 aspect-[4/5] md:col-span-7 md:aspect-[4/3]',
  'col-span-1 aspect-[4/5] md:col-span-5 md:aspect-[4/5]',
  'col-span-2 aspect-[4/3] md:col-span-12 md:aspect-[21/9]',
  'col-span-1 aspect-[4/5] md:col-span-5 md:aspect-[4/5]',
  'col-span-1 aspect-[4/5] md:col-span-7 md:aspect-[4/3]',
  'col-span-2 aspect-[4/3] md:col-span-12 md:aspect-[21/9]',
]

const iconButton =
  'flex size-12 shrink-0 items-center justify-center rounded-full border border-line-dark text-text-on-dark transition-colors duration-200 ease-soft hover:border-muted-on-dark'

export function ProjectGallery({ photos, title }: { photos: SiteImage[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const lastIndexRef = useRef<number | null>(null)
  const swipeStart = useRef<number | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  const total = photos.length
  const isOpen = index !== null

  const open = (i: number) => {
    lastIndexRef.current = i
    setIndex(i)
  }

  const close = useCallback(() => {
    dialogRef.current?.close()
  }, [])

  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + total) % total)),
    [total],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !isOpen) return

    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()
    closeButtonRef.current?.focus()

    return () => {
      document.documentElement.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClose = () => {
      setIndex(null)
      const trigger = lastIndexRef.current !== null ? triggerRefs.current[lastIndexRef.current] : null
      if (trigger?.isConnected) trigger.focus()
    }
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [])

  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      step(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      step(-1)
    } else if (e.key === 'Tab') {
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [],
      ).filter((el) => el.offsetParent !== null)
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  const current = index === null ? null : photos[index]

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
        {photos.map((photo, i) => (
          <li key={`${photo.src}-${i}`} className={cn(slots[i % slots.length])}>
            <button
              ref={(node) => {
                triggerRefs.current[i] = node
              }}
              type="button"
              onClick={() => open(i)}
              className="block size-full cursor-zoom-in rounded-photo"
              aria-label={`Open photo ${i + 1} of ${total}: ${photo.alt}`}
            >
              <Photo image={photo} className="size-full" sizes="(min-width: 768px) 60vw, 50vw" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`Photos of ${title}`}
        onKeyDown={onKeyDown}
        className="lightbox fixed inset-0 m-0 size-full max-h-none max-w-none bg-bg-dark p-0 text-text-on-dark"
      >
        {current ? (
          <div className="flex h-dvh flex-col gap-4 px-4 py-4 md:px-8 md:py-6">
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite" className="font-display text-base font-semibold">
                {index! + 1} of {total}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                className={iconButton}
                aria-label="Close photo viewer"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                className={cn(iconButton, 'hidden md:flex')}
                aria-label="Previous photo"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <div
                className="relative size-full touch-pan-y select-none"
                onPointerDown={(e) => {
                  swipeStart.current = e.clientX
                }}
                onPointerUp={(e) => {
                  if (swipeStart.current === null) return
                  const dx = e.clientX - swipeStart.current
                  swipeStart.current = null
                  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
                }}
                onPointerCancel={() => {
                  swipeStart.current = null
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img
                  key={current.src}
                  src={current.src.replace(/w=\d+/, 'w=2000')}
                  alt={current.alt}
                  draggable={false}
                  className="lightbox-photo absolute inset-0 size-full rounded-photo object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => step(1)}
                className={cn(iconButton, 'hidden md:flex')}
                aria-label="Next photo"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="line-clamp-2 text-sm text-muted-on-dark">{current.alt}</p>
              <div className="flex gap-2 md:hidden">
                <button type="button" onClick={() => step(-1)} className={iconButton} aria-label="Previous photo">
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} className={iconButton} aria-label="Next photo">
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
