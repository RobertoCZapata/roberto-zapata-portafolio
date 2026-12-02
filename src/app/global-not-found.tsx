import type { Metadata } from 'next'
import Link from 'next/link'
import { fontVariables } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'Page not found · Roberto Zapata',
  robots: { index: false },
}

// Served for any URL that matches no route. It renders outside the [lang] layout,
// so it brings its own document, styles and fonts.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main id="main" className="not-found">
          <div className="wrap">
            <p className="label">Split not recorded · 404</p>
            <h1 className="display">
              This page <span className="mark">did not finish.</span>
            </h1>
            <p className="lede">The address may be old or mistyped. The portfolio is one click away.</p>
            <p className="not-found-links">
              <Link className="button ink" href="/en">
                Go to the home page <span aria-hidden="true">→</span>
              </Link>
              <Link href="/es" hrefLang="es" lang="es">
                Ir al inicio en español
              </Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  )
}
