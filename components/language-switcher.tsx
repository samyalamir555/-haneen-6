'use client'

import 'flag-icons/css/flag-icons.min.css'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LOCALES, localeMeta, type Locale } from '@/lib/i18n/config'
import { useI18n } from '@/components/language-provider'

const pillBase =
  'rounded-full border border-border shadow-[0_16px_50px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-colors'

export function LanguageSwitcher({ tone = 'bg-surface/70' }: { tone?: string }) {
  const { locale, setLocale, dict } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = localeMeta(locale)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const select = (next: Locale) => {
    setLocale(next)
    setOpen(false)
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${dict.a11y.changeLanguage} — ${current.label}`}
        className={cn(
          pillBase,
          tone,
          'inline-flex h-12 items-center gap-2 px-3 text-foreground hover:border-aqua/50 hover:text-aqua',
        )}
      >
        <span className={cn('fi fis rounded-[3px] text-[1.05rem] ring-1 ring-foreground/15', `fi-${current.flag}`)} />
        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em]">{current.short}</span>
        <ChevronDown
          className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="menu"
          aria-label={dict.a11y.changeLanguage}
          className="animate-in fade-in slide-in-from-top-2 absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-border bg-surface/95 p-1.5 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl duration-200"
        >
          {LOCALES.map((item) => {
            const active = item.code === locale
            return (
              <li key={item.code} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  lang={item.code}
                  onClick={() => select(item.code)}
                  className={cn(
                    'flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-start text-xs font-bold transition-colors',
                    active
                      ? 'bg-aqua/15 text-aqua'
                      : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
                  )}
                >
                  <span
                    className={cn('fi fis shrink-0 rounded-[3px] text-[1.05rem] ring-1 ring-foreground/15', `fi-${item.flag}`)}
                  />
                  <span className="flex-1">{item.label}</span>
                  {active && <Check className="size-3.5 shrink-0" aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
