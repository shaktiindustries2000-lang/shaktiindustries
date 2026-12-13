import Link from 'next/link';
import { site, waLink } from '@/lib/site';
export default function Header() {
  return (<header className="bg-ink text-white"><div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
    <Link href="/" className="font-display text-2xl font-bold">{site.name}</Link>
    <nav aria-label="Main" className="flex flex-wrap items-center gap-5 text-sm">
      {[['/', 'Home'], ['/about', 'About Us'], ['/products', 'Product Range'], ['/contact', 'Contact Us']].map(([h, l]) => <Link key={h} href={h} className="hover:text-signal">{l}</Link>)}
      <a href={waLink('Hello, I would like to enquire about your machines.')} className="btn-wa !py-2">WhatsApp</a>
    </nav></div></header>);
}
