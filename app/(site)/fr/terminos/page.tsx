import LegalPageContent from '@/components/pages/LegalPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { getTermsPageCopy, termsPageMetadata } from '@/lib/i18n/copy/terms';

export const metadata = termsPageMetadata('fr');

export default function TerminosPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/terminos" />
      <LegalPageContent locale="fr" copy={getTermsPageCopy('fr')} />
    </>
  );
}
