import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  title: string
  id?: string
  intro?: ReactNode
  theme?: 'dark' | 'light'
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionHeading({ title, id, intro, theme = 'light', as: Tag = 'h2', className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <Tag id={id} className={cn(Tag === 'h1' ? 'type-h1' : 'type-h2', 'text-balance')}>
        {title}
      </Tag>
      {intro ? (
        <p
          className={cn(
            'type-body text-pretty',
            theme === 'dark' ? 'text-muted-on-dark' : 'text-muted-on-light',
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}
