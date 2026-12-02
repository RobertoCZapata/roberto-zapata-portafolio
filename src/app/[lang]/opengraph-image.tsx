import { ImageResponse } from 'next/og'
import { LANGS, getContent, isLang } from '@/content'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Roberto Zapata · Senior Frontend Engineer'

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const t = getContent(isLang(lang) ? lang : 'en')

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#f1f3ee',
          color: '#0d1014',
        }}
      >
        <div style={{ display: 'flex', fontSize: 30, letterSpacing: 2 }}>ROBERTO ZAPATA · SENIOR FRONTEND ENGINEER</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 104, fontWeight: 800, lineHeight: 1, textTransform: 'uppercase' }}>
          <div style={{ display: 'flex' }}>{t.hero.before}</div>
          <div style={{ display: 'flex', marginTop: 12 }}>
            <div style={{ display: 'flex', background: '#e4ff3a', padding: '0 14px' }}>{t.hero.marked}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 56, fontSize: 30, borderTop: '3px solid #0d1014', paddingTop: 24 }}>
          {t.splits.items.map((s) => (
            <div key={s.label} style={{ display: 'flex', color: '#1b36f5', fontWeight: 700, fontSize: 52 }}>
              {s.value}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
