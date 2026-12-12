import LegalPageContent from '@/components/pages/LegalPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { getPrivacyPageCopy, privacyPageMetadata } from '@/lib/i18n/copy/privacy';

export const metadata = privacyPageMetadata('fr');

export default function PrivacidadPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/privacidad" />
      <LegalPageContent locale="fr" copy={getPrivacyPageCopy('fr')} />
    </>
  );
}
