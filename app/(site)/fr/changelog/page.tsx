import ChangelogPageContent from '@/components/pages/ChangelogPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { changelogPageMetadata } from '@/lib/i18n/copy/pages/changelog';

export const metadata = changelogPageMetadata('fr');

export default function ChangelogPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/changelog" />
      <ChangelogPageContent locale="fr" />
    </>
  );
}
