import type { MetadataRoute } from 'next'
import { LANGS, SITE_URL } from '@/content'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/doit'].flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  )
}
