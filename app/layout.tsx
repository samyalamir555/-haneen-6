import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Anton, Cairo } from 'next/font/google'
import { LanguageProvider } from '@/components/language-provider'
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, localeMeta, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  ar: 'ar_AR',
  fr: 'fr_FR',
  es: 'es_ES',
}

async function resolveLocale(): Promise<Locale> {
  const store = await cookies()
  const value = store.get(LOCALE_COOKIE)?.value
  return isLocale(value) ? value : DEFAULT_LOCALE
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale()
  const { meta } = getDictionary(locale)

  return {
    title: meta.title,
    description: meta.description,
    keywords: [
      'Haneen El-Sherbeny',
      'حنين الشربيني',
      'graphic designer',
      'social media design',
      'digital content creation',
      'brand identity',
      'portfolio 2026',
    ],
    generator: 'v0.app',
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      apple: '/icon.svg',
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: OG_LOCALES[locale],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#05030c',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await resolveLocale()
  const dir = localeMeta(locale).dir

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${anton.variable} ${cairo.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <LanguageProvider initialLocale={locale}>{children}</LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
