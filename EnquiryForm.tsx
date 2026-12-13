'use client';
import { useState } from 'react';
import Script from 'next/script';
export default function EnquiryForm({ defaultProduct = '', products = [] }: { defaultProduct?: string; products?: string[] }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [err, setErr] = useState('');
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('sending'); setErr('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setState('done'); else { setErr(j.error || 'Something went wrong.'); setState('idle'); }
  }
  if (state === 'done') return <p role="status" className="border-l-4 border-ultra bg-mist p-4">Thank you. We have received your enquiry and will contact you shortly.</p>;
  const L = ({ n, t, children }: any) => <label className="block text-sm font-medium">{t}<div className="mt-1 font-normal">{children}</div></label>;
  return (<form onSubmit={submit} className="space-y-4">
    {key && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
    <div className="grid gap-4 sm:grid-cols-2">
      <L t="Name"><input name="name" required className="input" autoComplete="name" /></L>
      <L t="Company name"><input name="company" className="input" autoComplete="organization" /></L>
      <L t="Email"><input name="email" type="email" required className="input" autoComplete="email" /></L>
      <L t="Phone number"><input name="phone" type="tel" required className="input" autoComplete="tel" /></L></div>
    <L t="Product interested in"><input name="product" list="plist" defaultValue={defaultProduct} className="input" />
      <datalist id="plist">{products.map(p => <option key={p} value={p} />)}</datalist></L>
    <L t="Message"><textarea name="message" required rows={5} className="input" /></L>
    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
    {key && <div className="cf-turnstile" data-sitekey={key} />}
    {err && <p role="alert" className="text-red-700 text-sm">{err}</p>}
    <button disabled={state === 'sending'} className="btn-primary disabled:opacity-60">{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
  </form>);
}
