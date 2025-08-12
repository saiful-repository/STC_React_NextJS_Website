import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Handle root path redirect
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/en', request.url));
  }

  // Handle locale paths
  const pathnameHasLocale = /^\/(?:en|ar)(?:\/|$)/.test(pathname);

  if (!pathnameHasLocale) {
    // Redirect to default locale (en) if no locale is specified
    const locale = 'en';
    return NextResponse.redirect(
      new URL(`/${locale}${pathname}`, request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next|api|favicon.ico|assets).*)',
  ],
}; 