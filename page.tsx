import Link from 'next/link';
import { db, Product, Category } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import { site, waLink } from '@/lib/site';
export const revalidate = 60;
export default async function Home() {
  const [{ data: cats }, { data: latest }] = await Promise.all([
    db().from('categories').select('*').order('sort_order'),
    db().from('products').select('*, categories(name,slug)').eq('published', true).order('created_at', { ascending: false }).limit(6)]);
  const why = [['Built for paint production', 'Dispersers, mills and mixers designed around how paint plants actually run.'], ['Made to your requirement', 'Capacity, material and layout can be matched to your process.'], ['Direct from the manufacturer', 'Talk to the people who build the machine, before and after purchase.']];
  return (<>
    <section className="bg-ink text-white"><div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid gap-10 md:grid-cols-5 items-center">
      <div className="md:col-span-3"><h1 className="font-display text-5xl md:text-7xl font-bold leading-[0.95]">{site.tagline}</h1>
        <p className="mt-6 text-white/80 max-w-xl">Shakti Industries manufactures and supplies paint making machines, high speed dispersers, bead mills and industrial mixing equipment.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/products" className="btn-primary !bg-ultra hover:!bg-white hover:!text-ink">Explore products</Link>
          <a href={waLink('Hello, I would like to enquire about your machines.')} className="btn-wa">WhatsApp enquiry</a></div></div>
      <aside className="md:col-span-2 border border-white/30 p-5" aria-label="Product range">
        <p className="font-display text-xl border-b border-white/30 pb-2">Product range</p>
        <ul className="mt-2 divide-y divide-white/15 text-sm">{(cats as Category[] || []).slice(0, 8).map(c => <li key={c.id}><Link href={`/products?category=${c.slug}`} className="block py-2 hover:text-signal">{c.name}</Link></li>)}</ul></aside></div></section>
    <section className="max-w-6xl mx-auto px-4 mt-16"><h2 className="text-4xl font-bold">Why choose Shakti Industries</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">{why.map(([t, d]) => <div key={t} className="border-l-4 border-ultra pl-4"><h3 className="text-2xl font-semibold">{t}</h3><p className="text-steel mt-1">{d}</p></div>)}</div></section>
    <section className="max-w-6xl mx-auto px-4 mt-16"><div className="flex items-end justify-between"><h2 className="text-4xl font-bold">Latest products</h2><Link href="/products" className="text-ultra font-semibold">View all</Link></div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{(latest as Product[] || []).map(p => <ProductCard key={p.id} p={p} />)}</div></section>
    <section className="max-w-6xl mx-auto px-4 mt-16"><div className="bg-mist p-8 md:p-12 flex flex-wrap items-center justify-between gap-6">
      <h2 className="text-4xl font-bold max-w-lg">Tell us what you need to produce.</h2><Link href="/contact" className="btn-primary">Send an enquiry</Link></div></section></>);
}
