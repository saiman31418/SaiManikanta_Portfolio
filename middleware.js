import { NextResponse } from 'next/server'

export function middleware(request) {
  const { pathname } = request.nextUrl
  
  // Only apply to admin routes
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next()
  }
  
  // Skip middleware for login page - it has its own getServerSideProps
  if (pathname === '/admin/login') {
    return NextResponse.next()
  }
  
  // Check for admin cookie
  const cookie = request.cookies.get('admin')
  
  // If no admin cookie and trying to access /admin pages, redirect to login
  if (!cookie || cookie.value !== '1') {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*']
}
