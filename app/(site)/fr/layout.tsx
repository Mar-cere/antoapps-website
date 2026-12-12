import type { Metadata } from 'next';
import { manifestPath, siteKeywords } from '@/lib/i18n/copy/seo/site-metadata';

export const metadata: Metadata = {
  // Copy fr pendiente (F2–F4): keywords/manifest en inglés.
  keywords: siteKeywords.en,
  manifest: manifestPath.en,
};

export default function FrSiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
