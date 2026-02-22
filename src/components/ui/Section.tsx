import { clsx } from 'clsx'
import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  background?: 'white' | 'light' | 'accent' | 'dark'
  padding?: 'default' | 'compact' | 'large'
}

export function Section({
  children,
  className,
  id,
  background = 'white',
  padding = 'default',
}: SectionProps) {
  const backgrounds = {
    white: 'bg-white',
    light: 'bg-neutral-50',
    accent: 'bg-accent-50',
    dark: 'bg-neutral-900 text-white',
  }

  const paddings = {
    compact: 'py-12 md:py-16',
    default: 'py-20 md:py-28 lg:py-32',
    large: 'py-24 md:py-32 lg:py-40',
  }

  return (
    <section
      id={id}
      className={clsx(backgrounds[background], paddings[padding], className)}
    >
      {children}
    </section>
  )
}
