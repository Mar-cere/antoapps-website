import { FR_PUBLISHED, localePath, type Locale } from '@/lib/i18n/config';
import Link from 'next/link';

type LanguageSwitcherProps = {
  locale: Locale;
  /** Ruta sin prefijo de idioma, p. ej. `/bienvenida` o `/` */
  path: string;
  className?: string;
};

const SWITCH_LOCALES: { locale: Locale; label: string; lang: string; aria: string }[] = [
  { locale: 'es', label: 'ES', lang: 'es', aria: 'Español' },
  { locale: 'en', label: 'EN', lang: 'en', aria: 'English' },
  { locale: 'pt', label: 'PT', lang: 'pt-BR', aria: 'Português' },
  { locale: 'fr', label: 'FR', lang: 'fr', aria: 'Français' },
];

export default function LanguageSwitcher({ locale, path, className = '' }: LanguageSwitcherProps) {
  const items = SWITCH_LOCALES.filter((item) => item.locale !== 'fr' || FR_PUBLISHED);
  const ariaLabel =
    locale === 'en' || locale === 'fr' ? 'Language' : locale === 'pt' ? 'Idioma' : 'Idioma';

  return (
    <nav className={`lad-lang-switch ${className}`.trim()} aria-label={ariaLabel}>
      {items.map((item, index) => (
        <span key={item.locale} className="lad-lang-switch__item">
          {index > 0 ? <span aria-hidden="true">·</span> : null}
          <Link
            href={localePath(item.locale, path)}
            lang={item.lang}
            hrefLang={item.lang}
            aria-label={item.aria}
            aria-current={locale === item.locale ? 'page' : undefined}
            className={locale === item.locale ? 'is-active' : undefined}
          >
            {item.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
