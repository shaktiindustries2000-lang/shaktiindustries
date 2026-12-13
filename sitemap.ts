import { db } from '@/lib/supabase';
import { site } from '@/lib/site';
export const revalidate = 3600;
export default async function sitemap() {
  const { data } = await db().from('products').select('slug,updated_at').eq('published', true);
  return [...['', '/about', '/products', '/contact'].map(p => ({ url: site.url + p })), ...(data || []).map(p => ({ url: `${site.url}/products/${p.slug}`, lastModified: p.updated_at }))];
}
