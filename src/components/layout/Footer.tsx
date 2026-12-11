import { ArrowUp } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { fullName } from '../../data/profile'
import { scrollToId } from '../../hooks/useSmoothScroll'
import { SocialIcons } from '../ui/SocialIcons'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {fullName}. {t.footer.rights}
          </p>
          <p className="mt-1 font-mono text-xs text-muted/80">{t.footer.built}</p>
        </div>
        <SocialIcons size="sm" />
        <button
          type="button"
          onClick={() => scrollToId('top')}
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition hover:text-accent"
        >
          {t.footer.top} <ArrowUp className="size-4" />
        </button>
      </div>
    </footer>
  )
}
