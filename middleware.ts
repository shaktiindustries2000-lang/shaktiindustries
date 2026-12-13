import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
export async function middleware(req: NextRequest) {
  const p = req.nextUrl.pathname;
  if (p === '/admin/login' || p === '/api/admin/login') return NextResponse.next();
  try {
    const t = req.cookies.get('admin_session')?.value; if (!t) throw new Error();
    await jwtVerify(t, new TextEncoder().encode(process.env.SESSION_SECRET!));
    return NextResponse.next();
  } catch {
    if (p.startsWith('/api/')) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    return NextResponse.redirect(new URL('/admin/login', req.url));
  }
}
export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };
