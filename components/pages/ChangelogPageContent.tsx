'use client';

import Link from 'next/link';
import { resolveCopyLocale, type Locale } from '@/lib/i18n/config';
import { htmlLanguage, localePath } from '@/lib/i18n/config';
import { LocaleProvider } from '@/lib/i18n/context';
import {
  getChangelogPageCopy,
  type ChangelogChangeType,
  type ChangelogVersionStatus,
} from '@/lib/i18n/copy/pages/changelog';
import { getHomeV2Copy } from '@/lib/i18n/copy/home/home-v2';
import HomeMinimalNav from '@/components/layout/HomeMinimalNav';
import HomeMinimalFooter from '@/components/layout/HomeMinimalFooter';
import ClientInitializer from '@/components/ClientInitializer';
import CookieConsent from '@/components/CookieConsent';
import '@/styles/pages/home-landing-final.css';
import '@/styles/pages/home-v2.css';
import '@/styles/components/changelog.css';
import '@/styles/components/resources-crisis.css';

type ChangelogPageContentProps = {
  locale: Locale;
};

function getChangeIcon(type: ChangelogChangeType): string {
  const icons: Record<ChangelogChangeType, string> = {
    feature: '✨',
    improvement: '⚡',
    fix: '🐛',
    security: '🔒',
    breaking: '⚠️',
  };
  return icons[type];
}

function getStatusLabel(
  status: ChangelogVersionStatus | undefined,
  labels: ReturnType<typeof getChangelogPageCopy>['versionLabels'],
): string | null {
  if (status === 'current') return labels.statusCurrent;
  if (status === 'stable') return labels.statusStable;
  if (status === 'beta') return labels.statusBeta;
  if (status === 'deprecated') return labels.statusDeprecated;
  return null;
}

const CRISIS_LINES_HREF = 'https://findahelpline.com/';

function changelogDisclaimer(locale: Locale): {
  text: string;
  crisisLinkLabel?: string;
  crisisLinkHref?: string;
  crisisExternalHint?: string;
} {
  if (locale === 'fr') {
    return {
      text:
        'anto n’établit pas de diagnostic et ne remplace pas un suivi professionnel. Si tu es en crise, cherche de l’aide d’urgence dans ton pays.',
      crisisLinkLabel: 'Lignes d’urgence par pays',
      crisisLinkHref: CRISIS_LINES_HREF,
      crisisExternalHint: 'S’ouvre dans un nouvel onglet',
    };
  }
  const copyLocale = resolveCopyLocale(locale);
  if (copyLocale === 'en') {
    return {
      text: 'Anto does not replace therapy or professional clinical care. If you are in crisis, seek emergency help in your country.',
    };
  }
  if (copyLocale === 'pt') {
    return {
      text: 'A Anto não substitui terapia nem atendimento clínico profissional. Se você estiver em crise, procure ajuda de emergência no seu país.',
    };
  }
  return {
    text: 'Anto no sustituye terapia ni atención clínica profesional. Si estás en crisis, busca ayuda de emergencia en tu país.',
  };
}

export default function ChangelogPageContent({ locale }: ChangelogPageContentProps) {
  const copy = getChangelogPageCopy(locale);
  const nav = getHomeV2Copy(locale).nav;
  const disclaimer = changelogDisclaimer(locale);

  return (
    <LocaleProvider locale={locale}>
      <ClientInitializer />
      <div className="home-v2-shell changelog-shell">
        <HomeMinimalNav
          locale={locale}
          ctaHref={localePath(locale, '/bienvenida')}
          ctaLabel={nav.cta}
          ctaAria={nav.ctaAria}
        />
        <main
          id="main-content"
          role="main"
          className="home-landing-page home-landing-page--v2 changelog-page"
          lang={htmlLanguage(locale)}
        >
          <div className="container">
            <div className="changelog-container">
            <div className="changelog-header">
              <h1 className="changelog-title">{copy.header.title}</h1>
              <p className="changelog-subtitle">{copy.header.subtitle}</p>
              <div className="changelog-status-note">
                <span className="status-badge status-badge-current-banner">
                  {copy.header.storeVersionBadge}
                </span>
                <p className="status-text">{copy.header.statusText}</p>
              </div>
            </div>

            <div className="changelog-timeline">
              {copy.versions.map((version) => {
                const statusLabel = getStatusLabel(version.status, copy.versionLabels);

                return (
                  <div
                    key={version.version}
                    className={`version-card ${version.status === 'current' ? 'version-current' : ''}`}
                  >
                    <div className="version-header">
                      <div className="version-info">
                        <div className="version-number-wrapper">
                          <span className="version-number">{version.version}</span>
                          {statusLabel && version.status && (
                            <span className={`version-badge version-badge-${version.status}`}>
                              {statusLabel}
                            </span>
                          )}
                        </div>
                        <span className="version-date">
                          {new Date(version.date).toLocaleDateString(copy.dateLocale, {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>

                    {version.highlights && version.highlights.length > 0 && (
                      <div className="version-highlights">
                        <h3 className="highlights-title">{copy.versionLabels.highlightsTitle}</h3>
                        <ul className="highlights-list">
                          {version.highlights.map((highlight) => (
                            <li key={highlight} className="highlight-item">
                              <span className="highlight-icon">✨</span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {version.changes.length > 0 && (
                      <div className="version-changes">
                        <h3 className="changes-title">{copy.versionLabels.changesTitle}</h3>
                        <ul className="changes-list">
                          {version.changes.map((change) => (
                            <li key={change.description} className={`change-item change-${change.type}`}>
                              <span className={`change-icon change-icon-${change.type}`}>
                                {getChangeIcon(change.type)}
                              </span>
                              <span className="change-description">{change.description}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="changelog-footer">
              <p className="changelog-note">
                {copy.footer.textBeforeContact}{' '}
                <Link href={copy.footer.contactHref} className="changelog-link">
                  {copy.footer.contactLinkLabel}
                </Link>
                {copy.footer.textAfterContact}
              </p>
            </div>

            <div className="changelog-disclaimer">
              <p className="disclaimer-text">
                {disclaimer.text}
                {disclaimer.crisisLinkHref && disclaimer.crisisLinkLabel ? (
                  <>
                    {' '}
                    <a
                      href={disclaimer.crisisLinkHref}
                      className="resources-crisis__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {disclaimer.crisisLinkLabel}
                      {disclaimer.crisisExternalHint ? (
                        <span className="visually-hidden"> ({disclaimer.crisisExternalHint})</span>
                      ) : null}
                    </a>
                  </>
                ) : null}
              </p>
            </div>
          </div>
        </div>
      </main>
      <HomeMinimalFooter locale={locale} switchPath="/changelog" />
      </div>
      <CookieConsent compact bannerDelayMs={3000} showAfterScrollPx={120} />
    </LocaleProvider>
  );
}
