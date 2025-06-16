// app/api/logout/route.ts
import { logout } from '@/lib/session'
import { NextResponse } from 'next/server'

export async function POST() {
  await logout()
  return NextResponse.json({ success: true })
}

// // app/api/logout/route.ts
// import { logout } from '@/lib/session'
// import { NextResponse } from 'next/server'

// export async function POST() {
//   await logout()
//   return NextResponse.json({ success: true })
// }
