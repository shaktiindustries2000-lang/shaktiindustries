# Shakti Industries website (Phase 1-2)
1. Create a free project at supabase.com. In the SQL editor, run `supabase/schema.sql`.
2. Copy `.env.example` to `.env.local`; fill the Supabase URL + service-role key (Project settings > API).
3. `npm install`, then `npm run hash -- "YourAdminPassword"` and paste the output line into `.env.local`. Set ADMIN_EMAIL and SESSION_SECRET.
4. `npm run dev` and open http://localhost:3000 (admin: /admin/login).
Edit placeholder company details in `lib/site.ts`. Optional CAPTCHA: add Cloudflare Turnstile keys.
Until Phase 3, add or edit products in Supabase's Table Editor.
