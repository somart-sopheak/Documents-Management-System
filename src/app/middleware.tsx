// middleware.ts
import { getSession } from '@/lib/session'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const session = await getSession()

  // Redirect to login if no session
  if (!session && !request.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Block non-admins from admin routes
  if (request.nextUrl.pathname.startsWith('/admin') && session?.role !== 'admin') {
    return NextResponse.redirect(new URL('/unauthorized', request.url))
  }

  return NextResponse.next()
}

// // middleware.ts
// import type { NextRequest } from 'next/server'
// import { NextResponse } from 'next/server'

// export function middleware(request: NextRequest) {
//   const cookie = request.cookies.get('user-id')
//   const path = request.nextUrl.pathname

//   // If user is logged in and tries to access login page, redirect to dashboard
//   if (cookie && path === '/login') {
//     return NextResponse.redirect(new URL('/dashboard', request.url))
//   }

//   // If user is not logged in and tries to access protected pages, redirect to login
//   if (!cookie && path.startsWith('/dashboard')) {
//     return NextResponse.redirect(new URL('/login', request.url))
//   }

//   return NextResponse.next()
// }
