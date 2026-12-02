import { profile, type Content } from '@/content'

export function Contact({ t }: { t: Content }) {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display">
          {t.contact.heading}
        </h2>
        <p className="contact-body">{t.contact.body}</p>
        <dl className="contact-grid">
          <div>
            <dt className="label">{t.contact.emailLabel}</dt>
            <dd>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </dd>
          </div>
          <div>
            <dt className="label">{t.contact.elsewhere}</dt>
            <dd>
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.github}>GitHub</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
