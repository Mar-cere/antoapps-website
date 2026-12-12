import ResearchPageContent from '@/components/pages/ResearchPageContent';
import ResearchJsonLd from '@/components/seo/ResearchJsonLd';
import { researchPageMetadata } from '@/lib/i18n/copy/pages/research';

export const metadata = researchPageMetadata('fr');

export default function ResearchPageFr() {
  return (
    <>
      <ResearchJsonLd locale="fr" />
      <ResearchPageContent locale="fr" />
    </>
  );
}
