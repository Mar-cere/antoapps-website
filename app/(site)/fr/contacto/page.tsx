import ContactPageContent from '@/components/pages/ContactPageContent';
import EditorialWebPageJsonLd from '@/components/seo/EditorialWebPageJsonLd';
import { contactPageMetadata } from '@/lib/i18n/copy/contact';

export const metadata = contactPageMetadata('fr');

export default function ContactoPageFr() {
  return (
    <>
      <EditorialWebPageJsonLd locale="fr" path="/contacto" />
      <ContactPageContent locale="fr" />
    </>
  );
}
