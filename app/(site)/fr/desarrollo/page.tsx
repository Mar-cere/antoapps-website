import DesarrolloPageContent from '@/components/pages/DesarrolloPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { desarrolloPageMetadata } from '@/lib/i18n/copy/pages/desarrollo';

export const metadata = desarrolloPageMetadata('fr');

export default function DesarrolloPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/desarrollo" />
      <DesarrolloPageContent locale="fr" />
    </>
  );
}