'use client'

import { Download, Mail } from 'lucide-react'
import { ExtrudeText } from '@/components/extrude-text'
import { WhatsAppIcon } from '@/components/icons/whatsapp'
import { useI18n } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { CONTACT_EMAIL, CV_PATH } from '@/lib/site'
import { ContactShapes } from '@/components/section-shapes'

export function Contact() {
  const { dict } = useI18n()
  const copy = dict.contact

  const footerLinks = [
    { href: '#about', label: dict.nav.about },
    { href: '#work', label: dict.nav.work },
    { href: '#toolkit', label: dict.nav.toolkit },
  ]

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-24 overflow-hidden"
    >
      <ContactShapes />
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pb-20 pt-24 text-center md:px-8 md:pb-24 md:pt-32">
        <Reveal>
          <p className="eyebrow">{copy.eyebrow}</p>
        </Reveal>

        <Reveal delay={90} className="mt-8">
          <h2 className="font-display uppercase leading-[0.92] tracking-[-0.02em]">
            <ExtrudeText className="block text-[clamp(2.1rem,9.4vw,8.25rem)]">
              {copy.headingTop}
            </ExtrudeText>
            <span className="text-outline mt-[0.28em] block italic text-[clamp(2.1rem,9.4vw,8.25rem)] md:mt-[0.18em]">
              {copy.headingBottom}
            </span>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-7 max-w-xl text-balance text-sm font-semibold uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
            {copy.body}
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-10 w-full">
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={CV_PATH}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-aqua px-8 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-background shadow-[0_18px_50px_-16px_rgba(99,228,255,0.7)] transition-colors hover:bg-foreground sm:w-auto"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{copy.downloadCv}</span>
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-aqua px-8 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-background shadow-[0_18px_50px_-16px_rgba(99,228,255,0.7)] transition-colors hover:bg-foreground sm:w-auto"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>{copy.email}</span>
            </a>
            <a
              href="https://wa.me/201099504763"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border px-8 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-foreground transition-colors hover:border-aqua hover:text-aqua sm:w-auto"
            >
              <WhatsAppIcon className="size-4" />
              <span>{copy.whatsapp}</span>
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-border bg-[linear-gradient(100deg,#140c2e_0%,#120b2b_55%,#0e1430_100%)] shadow-[0_-1px_50px_-18px_rgba(99,228,255,0.3)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-[10px] font-bold uppercase tracking-[0.24em] text-foreground/65 sm:flex-row md:px-8">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <p className="flex items-center gap-2 text-foreground">
              <span>© 2026</span>
              <span lang="ar" dir="rtl" className="text-[14px] normal-case tracking-normal">
                {copy.footerName}
              </span>
            </p>
            <a
              href="https://wa.me/201068154059"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-aqua px-4 py-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ultra shadow-[0_10px_30px_-14px_rgba(99,228,255,0.8)] transition-colors hover:bg-foreground"
            >
              <WhatsAppIcon className="size-3.5" />
              <span dir="ltr">WhatsApp 010 6815 4059</span>
            </a>
          </div>
          <nav aria-label="Footer" className="flex items-center gap-7">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-aqua">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#top" className="transition-colors hover:text-aqua">
            {copy.backToTop}
          </a>
        </div>
      </footer>
    </section>
  )
}
