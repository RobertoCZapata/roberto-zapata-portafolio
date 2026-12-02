import Image from 'next/image'
import Link from 'next/link'
import { SITE_URL, profile, type Content, type Lang } from '@/content'
import { Contact } from './Contact'
import { SiteHeader } from './SiteHeader'

type Props = { lang: Lang; t: Content }

export function HomeView({ lang, t }: Props) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: 'Senior Frontend Engineer',
    url: `${SITE_URL}/${lang}`,
    email: `mailto:${profile.email}`,
    sameAs: [profile.linkedin, profile.github],
    worksFor: { '@type': 'Organization', name: 'Globant' },
    address: { '@type': 'PostalAddress', addressLocality: 'Bucaramanga', addressCountry: 'CO' },
  }

  // The teaser reuses two screenshots of the case study, with their captions as alt text.
  const desktopShot = t.doit.screens.web.find((shot) => shot.src.endsWith('session-cost.webp'))
  const phoneShot = t.doit.screens.mobile.find((shot) => shot.src.endsWith('mobile-today.webp'))

  return (
    <>
      <SiteHeader lang={lang} t={t} />
      <main id="main">
        <section className="hero">
          <div className="wrap">
            <p className="label">{t.hero.kicker}</p>
            <h1 className="display">
              {t.hero.before} <span className="mark">{t.hero.marked}</span>
            </h1>
            <p className="lede">{t.hero.lede}</p>
            <p className="hero-actions">
              <a className="button ink" href={`mailto:${profile.email}`}>
                {t.hero.cta} <span aria-hidden="true">→</span>
              </a>
              <Link href={`/${lang}/doit`}>{t.hero.secondary}</Link>
            </p>
          </div>
        </section>

        <section id="results" className="section" aria-labelledby="results-title" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="results-title" className="display">
                {t.splits.heading}
              </h2>
              <p>{t.splits.note}</p>
            </div>
            <ol className="splits">
              {t.splits.items.map((split) => (
                <li key={split.label} className="split">
                  <span className="label">{split.label}</span>
                  <span className="split-value">{split.value}</span>
                  <span className="split-title">
                    {split.title}
                    <span className="split-detail">{split.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band section" aria-labelledby="doit-title">
          <div className="wrap teaser">
            <div>
              <span className="label">{t.doitTeaser.eyebrow}</span>
              <h2 id="doit-title" className="display">
                {t.doitTeaser.title}
              </h2>
              <p className="dim">{t.doitTeaser.body}</p>
              <Link className="button" href={`/${lang}/doit`}>
                {t.doitTeaser.cta} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="teaser-shots">
              {desktopShot && (
                <div className="shot desktop">
                  <Image
                    src={desktopShot.src}
                    width={desktopShot.width}
                    height={desktopShot.height}
                    alt={desktopShot.alt}
                    sizes="(max-width: 760px) 80vw, 520px"
                  />
                </div>
              )}
              {phoneShot && (
                <div className="shot phone">
                  <Image src={phoneShot.src} width={phoneShot.width} height={phoneShot.height} alt={phoneShot.alt} sizes="(max-width: 760px) 34vw, 200px" />
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="building" className="section" aria-labelledby="building-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="building-title" className="display">
                {t.building.heading}
              </h2>
              <p>{t.building.note}</p>
            </div>
            {t.building.items.map((item) => (
              <article key={item.name} className="role">
                <div className="role-when">
                  <span className="status">{item.status}</span>
                  <span className="label">{item.period}</span>
                  <span className="label">{item.role}</span>
                </div>
                <div>
                  <h3>
                    {item.name} <span>· {item.tagline}</span>
                  </h3>
                  <p className="role-summary">{item.summary}</p>
                  <ul className="points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="stack label">{item.stack.join(' · ')}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-title" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="experience-title" className="display">
                {t.experience.heading}
              </h2>
            </div>
            {t.experience.roles.map((role) =>
              role.clients ? (
                <article key={role.company} className="role">
                  <div className="role-when">
                    <span className="label">{role.period}</span>
                    <span className="label">{role.place}</span>
                  </div>
                  <div>
                    <h3>
                      {role.company} <span>· {role.title}</span>
                    </h3>
                    {role.summary && <p className="role-summary">{role.summary}</p>}
                    {role.clients.map((client) => (
                      <div key={client.client} className="client">
                        <h4>
                          {client.client}
                          <span>{client.context}</span>
                        </h4>
                        <ul className="points">
                          {client.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                        {client.stats && (
                          <dl className="client-stats">
                            {client.stats.map((stat) => (
                              <div key={stat.label}>
                                <dt>{stat.value}</dt>
                                <dd>{stat.label}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              ) : (
                <article key={role.company} className="role earlier">
                  <div className="role-when">
                    <span className="label">{role.period}</span>
                    <span className="label">{role.place}</span>
                  </div>
                  <h3>
                    {role.company} <span>· {role.title}</span>
                  </h3>
                  <p>{role.line}</p>
                </article>
              ),
            )}
          </div>
        </section>

        <section id="toolkit" className="section" aria-labelledby="toolkit-title" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="toolkit-title" className="display">
                {t.toolkit.heading}
              </h2>
            </div>
            <div className="toolkit">
              <dl>
                {t.toolkit.groups.map((group) => (
                  <div key={group.name} className="kit-row">
                    <dt className="label">{group.name}</dt>
                    <dd>{group.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
              <div className="aside-block">
                <h3>{t.toolkit.certsHeading}</h3>
                <p className="label">{t.toolkit.certsIssuer}</p>
                <ul>
                  {t.toolkit.certs.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="aside-block">
                  <h3>{t.toolkit.educationHeading}</h3>
                  <p>{t.toolkit.education}</p>
                </div>
                <div className="aside-block">
                  <h3>{t.toolkit.languagesHeading}</h3>
                  <p>{t.toolkit.languages}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact t={t} />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
