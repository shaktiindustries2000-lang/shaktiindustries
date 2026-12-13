import Link from 'next/link';
import { site } from '@/lib/site';
export default function Footer() {
  return (<footer className="bg-ink text-white/80 mt-20"><div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3 text-sm">
    <div><p className="font-display text-2xl text-white">{site.name}</p><p className="mt-2">Paint manufacturing machinery and industrial equipment.</p></div>
    <div><p className="font-semibold text-white">Quick links</p><ul className="mt-2 space-y-1">
      {[['/about', 'About Us'], ['/products', 'Product Range'], ['/contact', 'Contact Us']].map(([h, l]) => <li key={h}><Link href={h} className="hover:text-signal">{l}</Link></li>)}</ul></div>
    <div><p className="font-semibold text-white">Contact</p><address className="mt-2 not-italic space-y-1"><p>{site.address}</p><p>{site.phone}</p><p>{site.email}</p></address></div>
  </div><p className="text-center text-xs py-4 border-t border-white/10">© {new Date().getFullYear()} {site.name}</p></footer>);
}
