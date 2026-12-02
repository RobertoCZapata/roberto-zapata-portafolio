import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { LANGS, getContent, isLang } from '@/content'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Roberto Zapata · Senior Frontend Engineer'

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

// Same face as the site headline. The image is rendered once at build time.
function loadFont(weight: 700 | 800) {
  return readFile(join(process.cwd(), `node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-${weight}-normal.woff`))
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const t = getContent(isLang(lang) ? lang : 'en')
  const [bold, extraBold] = await Promise.all([loadFont(700), loadFont(800)])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 72px',
          background: '#f1f3ee',
          color: '#0d1014',
          fontFamily: 'Barlow Condensed',
        }}
      >
        <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, letterSpacing: 3 }}>ROBERTO ZAPATA · SENIOR FRONTEND ENGINEER</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 124, fontWeight: 800, lineHeight: 0.9, textTransform: 'uppercase' }}>
          <div style={{ display: 'flex' }}>{t.hero.before}</div>
          <div style={{ display: 'flex', marginTop: 10 }}>
            <div style={{ display: 'flex', background: '#e4ff3a', padding: '6px 16px 0' }}>{t.hero.marked}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 64, borderTop: '3px solid #0d1014', paddingTop: 20 }}>
          {t.splits.items.map((s) => (
            <div key={s.label} style={{ display: 'flex', color: '#1b36f5', fontWeight: 800, fontSize: 60, lineHeight: 1 }}>
              {s.value}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Barlow Condensed', data: bold, weight: 700, style: 'normal' },
        { name: 'Barlow Condensed', data: extraBold, weight: 800, style: 'normal' },
      ],
    },
  )
}
