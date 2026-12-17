import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface LinkButtonProps {
  href: string
  children: ReactNode
  icon?: LucideIcon
  variant?: 'solid' | 'outline' | 'light'
  external?: boolean
  download?: string
  className?: string
}

export const buttonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-xs font-medium tracking-[0.18em] uppercase motion-safe:transition-colors'

const variants = {
  solid: 'bg-primary-strong text-surface hover:bg-ink',
  outline: 'border border-primary-strong/40 text-primary-strong hover:border-primary-strong hover:bg-primary-strong hover:text-surface',
  light: 'bg-surface text-ink hover:bg-secondary',
} as const

export function LinkButton({ href, children, icon: Icon, variant = 'solid', external = false, download, className = '' }: LinkButtonProps) {
  return (
    <a
      href={href}
      download={download}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`${buttonBase} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />}
      {children}
    </a>
  )
}
