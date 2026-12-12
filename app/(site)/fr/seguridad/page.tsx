import SecurityPageContent from '@/components/pages/SecurityPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { securityPageMetadata } from '@/lib/i18n/copy/pages/security-metadata';

export const metadata = securityPageMetadata('fr');

export default function SecurityPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/seguridad" />
      <SecurityPageContent locale="fr" />
    </>
  );
}
