import { profile, type Content } from '@/content'

export function SiteFooter({ t }: { t: Content }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} Roberto Zapata. {t.footer.built}</span>
        <a href={profile.repo}>{t.footer.source}</a>
      </div>
    </footer>
  )
}
