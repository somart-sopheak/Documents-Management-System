// // middleware.ts
// import { getSession } from '@/lib/session'
// import type { NextRequest } from 'next/server'
// import { NextResponse } from 'next/server'

// export async function middleware(request: NextRequest) {
//   const session = await getSession()

//   // Redirect to login if no session
//   if (!session && !request.nextUrl.pathname.startsWith('/login')) {
//     return NextResponse.redirect(new URL('/login', request.url))
//   }

//   // Block non-admins from admin routes
//   if (request.nextUrl.pathname.startsWith('/admin') && session?.role !== 'admin') {
//     return NextResponse.redirect(new URL('/unauthorized', request.url))
//   }

//   return NextResponse.next()
// }

// middleware.ts
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const session = await fetch(new URL('/api/session', request.url)).then((res) => res.json())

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
