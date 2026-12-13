import Link from 'next/link';
export default function NotFound() { return <div className="max-w-xl mx-auto px-4 py-24"><h1 className="text-6xl font-bold">Page not found</h1><p className="mt-3 text-steel">The page you are looking for does not exist or has moved.</p><Link href="/products" className="btn-primary mt-6">Browse products</Link></div>; }
