import AboutPageContent from '@/components/pages/AboutPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { aboutPageMetadata } from '@/lib/i18n/copy/pages/about-metadata';

export const metadata = aboutPageMetadata('fr');

export default function AboutPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/sobre-nosotros" />
      <AboutPageContent locale="fr" />
    </>
  );
}
