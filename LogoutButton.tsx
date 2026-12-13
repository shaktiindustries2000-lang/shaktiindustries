'use client';
export default function LogoutButton() { return <button className="btn-primary !py-2" onClick={async () => { await fetch('/api/admin/logout', { method: 'POST' }); location.href = '/admin/login'; }}>Sign out</button>; }
