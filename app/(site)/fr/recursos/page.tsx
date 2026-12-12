import ResourcesPageContent from '@/components/pages/ResourcesPageContent';
import { resourcesPageMetadata } from '@/lib/i18n/copy/pages/resources';

export const metadata = resourcesPageMetadata('fr');

export default function ResourcesPageFr() {
  return <ResourcesPageContent locale="fr" />;
}
