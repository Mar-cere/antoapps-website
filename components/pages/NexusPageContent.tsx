'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { htmlLanguage, localePath } from '@/lib/i18n/config';
import { LocaleProvider } from '@/lib/i18n/context';
import { getNexusPageCopy } from '@/lib/i18n/copy/pages/nexus';
import { getEditorialImagePath } from '@/lib/assets/editorial-images';
import ClientInitializer from '@/components/ClientInitializer';
import CookieConsent from '@/components/CookieConsent';
import HomeMinimalFooter from '@/components/layout/HomeMinimalFooter';
import NexusNav from '@/components/nexus/NexusNav';
import NexusWorld from '@/components/nexus/NexusWorld';
import '@/styles/pages/home-landing-final.css';
import '@/styles/components/nexus.css';
import '@/styles/components/resources-crisis.css';

type NexusPageContentProps = {
  locale: Locale;
};

function nexusDeveloperLabel(locale: Locale): string {
  if (locale === 'fr') return 'accès développeurs';
  if (locale === 'en') return 'Developer sign-in';
  if (locale === 'pt') return 'Acesso de desenvolvedores';
  return 'ingreso desarrolladores';
}

const CONTRACT = `THESIS: Anto's intelligence as continuity, told in type on a flat carbon page.
OWN-WORLD: Carbon #101216, system sans, solid periwinkle. No particle field, no teal, no navy wash.
STORY: Conversations shape a system that understands you; memory, pattern, strategy; try Anto.
FIRST VIEWPORT: title and store CTAs on carbon. No constellation.
SECOND ACT: the same message, two nights; trust last.
FORM: Nexus esencial. Flat surfaces, capsule CTAs, one accent.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md`;

export default function NexusPageContent({ locale }: NexusPageContentProps) {
  const copy = getNexusPageCopy(locale);

  return (
    <LocaleProvider locale={locale}>
      <div className="nexus-page">
        <div hidden aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<!-- ${CONTRACT} -->` }} />
        <ClientInitializer />
        <a className="nexus-skip" href="#main-content">
          {copy.skip}
        </a>
        <NexusNav locale={locale} copy={copy.nav} />
        <main id="main-content" lang={htmlLanguage(locale)}>
          <NexusWorld locale={locale} copy={copy} />
          <section className="nexus-trust" aria-labelledby="nexus-trust-title">
            <div className="nexus-trust__inner">
              <figure className="nexus-trust__figure">
                <Image
                  src={getEditorialImagePath('deskRain')}
                  alt={copy.trust.imageAlt}
                  width={1536}
                  height={1024}
                  className="nexus-trust__img"
                  sizes="(max-width: 959px) 100vw, 46vw"
                  quality={85}
                />
              </figure>
              <div className="nexus-trust__copy">
                <h2 id="nexus-trust-title" className="nexus-trust__title">
                  {copy.trust.aria}
                </h2>
                <ul className="nexus-trust__list">
                  {copy.trust.items.map((item) => (
                    <li key={item.id} className="nexus-trust__item">
                      <h3 className="nexus-trust__heading">{item.title}</h3>
                      <p className="nexus-trust__body">
                        {item.body}
                        {item.crisisLinkHref && item.crisisLinkLabel ? (
                          <>
                            {' '}
                            <a
                              href={item.crisisLinkHref}
                              className="resources-crisis__link"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.crisisLinkLabel}
                              {item.crisisExternalHint ? (
                                <span className="visually-hidden"> ({item.crisisExternalHint})</span>
                              ) : null}
                            </a>
                          </>
                        ) : null}
                      </p>
                      <Link href={item.href} className="nexus-trust__link">
                        {item.linkLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
        <HomeMinimalFooter
          locale={locale}
          switchPath="/nexus"
          developerHref={localePath(locale, '/nexus/ingreso')}
          developerLabel={nexusDeveloperLabel(locale)}
        />
        <CookieConsent
          compact
          bannerDelayMs={8000}
          showAfterScrollPx={900}
          mobileBannerDelayMs={12000}
          mobileShowAfterScrollPx={1600}
        />
      </div>
    </LocaleProvider>
  );
}
