import type { Metadata } from 'next';
import { Barlow_Condensed, IBM_Plex_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-display' });
const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Paint Manufacturing Machine Manufacturer | Shakti Industries', template: '%s | Shakti Industries' },
  description: 'Shakti Industries manufactures and supplies paint manufacturing machines, high speed dispersers, bead mills, industrial mixers and related equipment.',
  openGraph: { siteName: site.name, type: 'website' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url, email: site.email, telephone: site.phone };
  return (<html lang="en" className={`${display.variable} ${body.variable}`}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    <Header /><main>{children}</main><Footer /></body></html>);
}
