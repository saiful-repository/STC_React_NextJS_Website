import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Get the pathname from the request
  const pathname = request.nextUrl.pathname;

  // Only redirect the root path to /en
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/en';
    return NextResponse.redirect(url);
  }

  // For all other paths, continue normally
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match only the root path
     */
    '/',
  ],
}; 