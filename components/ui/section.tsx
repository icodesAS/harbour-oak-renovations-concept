import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type SectionProps = ComponentProps<'section'> & {
  theme: 'dark' | 'light'
  /** Light sections can sit on the white surface instead of the off-white page colour. */
  surface?: boolean
  /** Remove the default vertical padding (for sections that manage their own). */
  flush?: boolean
}

export function Section({ theme, surface = false, flush = false, className, ...props }: SectionProps) {
  return (
    <section
      data-theme={theme}
      className={cn(
        !flush && 'py-20 md:py-32',
        theme === 'dark'
          ? 'bg-bg-dark text-text-on-dark'
          : surface
            ? 'bg-surface-light text-text-on-light'
            : 'bg-bg-light text-text-on-light',
        className,
      )}
      {...props}
    />
  )
}
