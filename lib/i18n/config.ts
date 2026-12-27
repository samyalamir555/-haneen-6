export const LOCALES = [
  { code: 'en', label: 'English', short: 'EN', flag: 'us', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'AR', flag: 'eg', dir: 'rtl' },
  { code: 'fr', label: 'Français', short: 'FR', flag: 'fr', dir: 'ltr' },
  { code: 'es', label: 'Español', short: 'ES', flag: 'es', dir: 'ltr' },
] as const

export type Locale = (typeof LOCALES)[number]['code']

export const DEFAULT_LOCALE: Locale = 'en'
export const LOCALE_COOKIE = 'haneen-locale'

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && LOCALES.some((locale) => locale.code === value)
}

export function localeMeta(locale: Locale) {
  return LOCALES.find((item) => item.code === locale) ?? LOCALES[0]
}

export function format(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''))
}
