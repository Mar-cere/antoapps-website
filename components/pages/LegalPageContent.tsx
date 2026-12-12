'use client';

import { resolveCopyLocale, type LegalLocale } from '@/lib/i18n/config';
import { htmlLanguage, localePath } from '@/lib/i18n/config';
import { LocaleProvider } from '@/lib/i18n/context';
import type { LegalPageCopy } from '@/lib/i18n/copy/legal-shared';
import { getHomeV2Copy } from '@/lib/i18n/copy/home/home-v2';
import HomeMinimalNav from '@/components/layout/HomeMinimalNav';
import HomeMinimalFooter from '@/components/layout/HomeMinimalFooter';
import ClientInitializer from '@/components/ClientInitializer';
import CookieConsent from '@/components/CookieConsent';
import { LegalDocument } from '@/components/legal/LegalDocument';
import '@/styles/pages/home-landing-final.css';
import '@/styles/pages/home-v2.css';
import '@/styles/components/privacy.css';
import '@/styles/components/resources-crisis.css';

type LegalPageContentProps = {
  locale: LegalLocale;
  copy: LegalPageCopy;
};

export default function LegalPageContent({ locale, copy }: LegalPageContentProps) {
  const fallbackDisclaimer =
    resolveCopyLocale(locale) === 'en'
      ? 'Anto does not diagnose or replace a therapist. If you are in crisis, seek emergency help in your country.'
      : resolveCopyLocale(locale) === 'pt'
        ? 'A Anto não diagnostica nem substitui um terapeuta. Se você estiver em crise, procure ajuda de emergência no seu país.'
        : 'Anto no diagnostica ni sustituye a un terapeuta. Si estás en crisis, busca ayuda de emergencia en tu país.';
  const disclaimer = copy.disclaimer ?? fallbackDisclaimer;
  const nav = getHomeV2Copy(locale).nav;
  const label = copy.breadcrumbs.currentLabel.toLowerCase();
  const isPrivacy =
    label.includes('privacidad') || label.includes('privacidade') || label.includes('privacy');
  const switchPath = isPrivacy ? '/privacidad' : '/terminos';
  const showCrisisLink =
    Boolean(copy.crisisLinkHref) &&
    Boolean(copy.crisisLinkLabel) &&
    Boolean(copy.crisisExternalHint);

  return (
    <LocaleProvider locale={locale}>
      <ClientInitializer />
      <div className="home-v2-shell legal-shell">
        <HomeMinimalNav
          locale={locale}
          ctaHref={localePath(locale, '/bienvenida')}
          ctaLabel={nav.cta}
          ctaAria={nav.ctaAria}
        />
        <main className="home-landing-page home-landing-page--v2 legal-page" lang={htmlLanguage(locale)}>
          <LegalDocument copy={copy} />

        <section className="legal-disclaimer" data-fade-section>
          <div className="container">
            <p className="disclaimer-text reveal-on-scroll">
              {disclaimer}
              {showCrisisLink ? (
                <>
                  {' '}
                  <a
                    href={copy.crisisLinkHref}
                    className="resources-crisis__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy.crisisLinkLabel}
                    <span className="visually-hidden"> ({copy.crisisExternalHint})</span>
                  </a>
                </>
              ) : null}
            </p>
          </div>
        </section>
      </main>
      <HomeMinimalFooter locale={locale} switchPath={switchPath} />
      </div>
      <CookieConsent compact bannerDelayMs={3000} showAfterScrollPx={120} />
    </LocaleProvider>
  );
}
