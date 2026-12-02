import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { LANGS, SITE_URL, getContent, isLang } from '@/content'
import { fontVariables } from '../fonts'
import '../globals.css'

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = getContent(lang)
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: 'Roberto Zapata' }],
    openGraph: {
      type: 'website',
      siteName: 'Roberto Zapata',
      locale: lang === 'es' ? 'es_CO' : 'en_US',
    },
    twitter: { card: 'summary_large_image' },
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f1f3ee' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1115' },
  ],
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getContent(lang)

  return (
    <html lang={lang} className={fontVariables}>
      <body>
        <a className="skip" href="#main">
          {t.nav.skip}
        </a>
        {children}
        <SiteFooter t={t} />
      </body>
    </html>
  )
}
