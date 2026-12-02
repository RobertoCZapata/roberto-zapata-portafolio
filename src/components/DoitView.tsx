import Image from 'next/image'
import Link from 'next/link'
import { profile, type Content, type Lang, type Shot } from '@/content'
import { Contact } from './Contact'
import { SiteHeader } from './SiteHeader'

type Props = { lang: Lang; t: Content }

function Figure({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <figure>
      <div className="shot">
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} />
      </div>
      <figcaption>{shot.caption}</figcaption>
    </figure>
  )
}

export function DoitView({ lang, t }: Props) {
  const d = t.doit
  const [today, ...restWeb] = d.screens.web

  return (
    <>
      <div className="band">
        <SiteHeader lang={lang} t={t} path="/doit" />
      </div>
      <main id="main">
        <section className="band case-head">
          <div className="wrap">
            <Link className="back" href={`/${lang}`}>
              ← {d.back}
            </Link>
            <h1 className="display">{d.title}</h1>
            <p className="label">{d.eyebrow}</p>
            <p className="intro" style={{ marginTop: '1.25rem' }}>
              {d.intro}
            </p>
            <dl className="facts">
              {d.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="fact-value">{fact.value}</dt>
                  <dd className="fact-label">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="prose">
              <h2 className="display">{d.problem.heading}</h2>
              <div className="prose-body">
                {d.problem.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="prose">
              <h2 className="display">{d.role.heading}</h2>
              <div className="prose-body">
                <p>{d.role.intro}</p>
                <ul className="points" style={{ marginTop: 0 }}>
                  {d.role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="band section" aria-labelledby="screens-title">
          <div className="wrap">
            <div className="screens-head">
              <h2 id="screens-title" className="display">
                {d.screens.heading}
              </h2>
              <p className="dim">{d.screens.note}</p>
            </div>
            <div className="screens">
              <Figure shot={today} sizes="(max-width: 1120px) 100vw, 1040px" />
              <div className="screens-pair">
                {restWeb.map((shot) => (
                  <Figure key={shot.src} shot={shot} sizes="(max-width: 760px) 100vw, 500px" />
                ))}
              </div>
              <div className="screens-phones">
                {d.screens.mobile.map((shot) => (
                  <Figure key={shot.src} shot={shot} sizes="(max-width: 760px) 80vw, 320px" />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section light">
          <div className="wrap">
            <div className="prose">
              <h2 className="display">{d.architecture.heading}</h2>
              <div className="prose-body" style={{ maxWidth: '46rem' }}>
                <p>{d.architecture.intro}</p>
                <div className="arch" role="img" aria-label={d.architecture.intro}>
                  <div className="arch-row">
                    {d.architecture.clients.map((client) => (
                      <div key={client.name} className="arch-box">
                        <strong>{client.name}</strong>
                        <span>{client.tech}</span>
                      </div>
                    ))}
                  </div>
                  <div className="arch-link" />
                  <div className="arch-box">
                    <strong>{d.architecture.contract.name}</strong>
                    <span>{d.architecture.contract.tech}</span>
                  </div>
                  <div className="arch-link" />
                  <div className="arch-box solid">
                    <strong>{d.architecture.api.name}</strong>
                    <span>{d.architecture.api.tech}</span>
                  </div>
                  <div className="arch-link" />
                  <ul className="arch-services">
                    {d.architecture.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="prose">
              <h2 className="display">{d.decisions.heading}</h2>
              <div className="decisions" style={{ maxWidth: 'var(--measure)' }}>
                {d.decisions.items.map((item) => (
                  <div key={item.title} className="decision">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="prose">
              <h2 className="display">{d.testing.heading}</h2>
              <div className="prose-body" style={{ maxWidth: '46rem' }}>
                <p style={{ maxWidth: 'var(--measure)' }}>{d.testing.body}</p>
                <dl className="facts" style={{ marginTop: '0.5rem' }}>
                  {d.testing.items.map((item) => (
                    <div key={item.label}>
                      <dt className="fact-value">{item.value}</dt>
                      <dd className="fact-label">{item.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="band section cta">
          <div className="wrap">
            <h2 className="display">{d.cta.heading}</h2>
            <p className="dim">{d.cta.body}</p>
            <a className="button" href={profile.doitApp}>
              {d.cta.button} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <Contact t={t} />
      </main>
    </>
  )
}
