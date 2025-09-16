import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SESSION_COOKIE_NAME = 'sanatani_session';

export function middleware(request: NextRequest) {
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME);
  const { pathname } = request.nextUrl;
  
  const loginUrl = new URL('/', request.url);

  // If user is logged in, redirect them from the login page
  if (sessionCookie && pathname === '/') {
    try {
      const session = JSON.parse(sessionCookie.value);
      if (session.role === 'admin') {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      if (session.role === 'customer') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }
    } catch (e) {
      // Invalid cookie, let them stay on login page
      return NextResponse.next();
    }
  }

  // Protect dashboard and admin routes
  if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard')) {
    if (!sessionCookie) {
      return NextResponse.redirect(loginUrl);
    }
  
    try {
      const session = JSON.parse(sessionCookie.value);
      
      if (pathname.startsWith('/admin') && session.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }
  
      if (pathname.startsWith('/dashboard') && session.role !== 'customer') {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
    } catch (error) {
      // Invalid cookie, redirect to login
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete(SESSION_COOKIE_NAME);
      return response;
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
