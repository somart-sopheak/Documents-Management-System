// app/api/login/route.ts
import { login } from '@/lib/session'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { email, password } = await request.json()
  const user = await login(email, password)

  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  return NextResponse.json(user)
}

// // app/api/login/route.ts
// import { login } from '@/lib/session'
// import { NextResponse } from 'next/server'

// export async function POST(request: Request) {
//   const { email } = await request.json()
//   const user = await login(email)

//   if (!user) {
//     return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
//   }

//   return NextResponse.json(user)
// }
