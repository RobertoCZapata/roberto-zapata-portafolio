import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Condensed, IBM_Plex_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { LANGS, SITE_URL, getContent, isLang } from '@/content'
import '../globals.css'

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-display', display: 'swap' })
const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' })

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
    <html lang={lang} className={`${display.variable} ${body.variable} ${mono.variable}`}>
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
