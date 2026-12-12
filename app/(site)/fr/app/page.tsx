import AppPageContent from '@/components/pages/AppPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { appPageMetadata } from '@/lib/i18n/copy/app';

export const metadata = appPageMetadata('fr');

export default function AppPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/app" />
      <AppPageContent locale="fr" />
    </>
  );
}
