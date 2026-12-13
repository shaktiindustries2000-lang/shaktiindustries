import type { Metadata } from 'next';
import Link from 'next/link';
import { db, Product, Category } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
export const metadata: Metadata = { title: 'Product Range', description: 'Paint manufacturing machines, high speed dispersers, bead mills, mixers and industrial equipment from Shakti Industries.', alternates: { canonical: '/products' } };
const PER = 12;
export default async function Products({ searchParams }: { searchParams: { q?: string; category?: string; page?: string } }) {
  const page = Math.max(1, Number(searchParams.page) || 1), q = (searchParams.q || '').trim().replace(/[%,()]/g, ' ');
  const { data: cats } = await db().from('categories').select('*').order('sort_order');
  const cat = (cats as Category[] || []).find(c => c.slug === searchParams.category);
  let query = db().from('products').select('*, categories(name,slug)', { count: 'exact' }).eq('published', true);
  if (cat) query = query.eq('category_id', cat.id);
  if (q) query = query.ilike('name', `%${q}%`);
  const { data, count } = await query.order('created_at', { ascending: false }).range((page - 1) * PER, page * PER - 1);
  const pages = Math.ceil((count || 0) / PER);
  const href = (o: Record<string, string | number | undefined>) => { const p = new URLSearchParams(); const m = { q, category: searchParams.category, ...o }; Object.entries(m).forEach(([k, v]) => v && p.set(k, String(v))); return `/products?${p}`; };
  return (<div className="max-w-6xl mx-auto px-4 py-12"><h1 className="text-5xl font-bold">Product Range</h1>
    <form className="mt-6 flex gap-2" role="search"><input name="q" defaultValue={q} placeholder="Search products by name" aria-label="Search products" className="input max-w-sm" />
      {cat && <input type="hidden" name="category" value={cat.slug} />}<button className="btn-primary">Search</button></form>
    <div className="mt-6 flex flex-wrap gap-2 text-sm"><Link href={href({ category: undefined, page: 1 })} className={`px-3 py-1 border ${!cat ? 'bg-ink text-white' : 'border-steel/40'}`}>All</Link>
      {(cats as Category[] || []).map(c => <Link key={c.id} href={href({ category: c.slug, page: 1 })} className={`px-3 py-1 border ${cat?.id === c.id ? 'bg-ink text-white' : 'border-steel/40'}`}>{c.name}</Link>)}</div>
    {!data?.length ? <p className="mt-10 text-steel">No products found. Try a different search or category.</p> :
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{(data as Product[]).map(p => <ProductCard key={p.id} p={p} />)}</div>}
    {pages > 1 && <nav aria-label="Pagination" className="mt-10 flex gap-4">{page > 1 && <Link href={href({ page: page - 1 })}>Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link href={href({ page: page + 1 })}>Next</Link>}</nav>}
  </div>);
}
