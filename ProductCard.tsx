import Link from 'next/link';
import type { Product } from '@/lib/supabase';
export default function ProductCard({ p }: { p: Product }) {
  return (<Link href={`/products/${p.slug}`} className="group block border border-steel/25 hover:border-ultra transition-colors">
    <div className="aspect-[4/3] bg-mist flex items-center justify-center overflow-hidden">
      {p.main_image ? <img src={p.main_image} alt={p.image_alt || p.name} loading="lazy" className="w-full h-full object-cover" />
        : <span className="text-steel text-sm">Product image coming soon</span>}</div>
    <div className="p-4"><p className="text-xs text-steel">{p.categories?.name}</p>
      <h3 className="text-xl font-semibold group-hover:text-ultra">{p.name}</h3>
      <p className="text-sm text-steel mt-1 line-clamp-2">{p.short_description}</p></div></Link>);
}
