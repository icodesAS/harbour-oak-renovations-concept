'use client'

import { Minus, Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { cn } from '@/lib/utils'

type AccordionItem = { question: string; answer: string }

type AccordionProps = {
  items: AccordionItem[]
  theme?: 'dark' | 'light'
  headingLevel?: 'h3' | 'h4'
}

export function Accordion({ items, theme = 'light', headingLevel: Heading = 'h3' }: AccordionProps) {
  const baseId = useId()
  const [open, setOpen] = useState<Set<number>>(() => new Set())

  const toggle = (index: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })

  const line = theme === 'dark' ? 'border-line-dark' : 'border-line-light'
  const muted = theme === 'dark' ? 'text-muted-on-dark' : 'text-muted-on-light'

  return (
    <div className={cn('border-t', line)}>
      {items.map((item, index) => {
        const isOpen = open.has(index)
        const buttonId = `${baseId}-btn-${index}`
        const panelId = `${baseId}-panel-${index}`
        return (
          <div key={item.question} className={cn('border-b', line)}>
            <Heading className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex min-h-12 w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold leading-snug"
              >
                <span className="text-pretty">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-full border',
                    line,
                  )}
                >
                  {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-[250ms] ease-soft',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <p className={cn('type-body pb-6 pr-12', muted)}>{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
