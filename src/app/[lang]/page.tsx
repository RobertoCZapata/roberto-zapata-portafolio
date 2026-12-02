import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HomeView } from '@/components/HomeView'
import { getContent, isLang } from '@/content'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  return {
    alternates: { canonical: `/${lang}`, languages: { en: '/en', es: '/es', 'x-default': '/en' } },
    openGraph: { url: `/${lang}` },
  }
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return <HomeView lang={lang} t={getContent(lang)} />
}
