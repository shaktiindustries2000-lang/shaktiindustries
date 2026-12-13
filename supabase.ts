import { createClient } from '@supabase/supabase-js';
// Server-only: uses the service-role key. Never import this in a 'use client' file.
export const db = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
export type Category = { id: string; name: string; slug: string; description: string | null };
export type Product = { id: string; name: string; slug: string; category_id: string | null; short_description: string | null; description: string | null;
  main_image: string | null; gallery: string[]; image_alt: string | null; specs: { label: string; value: string }[]; applications: string[]; features: string[];
  related_slugs: string[]; seo_title: string | null; seo_description: string | null; seo_keywords: string | null; schema_json: any; published: boolean; categories?: { name: string; slug: string } | null };
