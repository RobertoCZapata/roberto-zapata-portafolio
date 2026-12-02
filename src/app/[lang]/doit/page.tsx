import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DoitView } from '@/components/DoitView'
import { getContent, isLang } from '@/content'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = getContent(lang)
  return {
    title: t.meta.doitTitle,
    description: t.meta.doitDescription,
    alternates: { canonical: `/${lang}/doit`, languages: { en: '/en/doit', es: '/es/doit', 'x-default': '/en/doit' } },
    openGraph: { url: `/${lang}/doit`, title: t.meta.doitTitle, description: t.meta.doitDescription },
  }
}

export default async function DoitPage({ params }: Props) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return <DoitView lang={lang} t={getContent(lang)} />
}
