// 'use server'

// import { cookies } from 'next/headers'

// type User = {
//   id: string
//   name: string
//   email: string
//   role: 'ADMIN' | 'USER'
//   password: string
// }

// const mockUsers: User[] = [
//   { id: '1', name: 'Admin', email: 'admin@example.com', role: 'ADMIN', password: '1' },
//   { id: '2', name: 'User', email: 'user@example.com', role: 'USER', password: '1' },
// ]

// export async function getSession() {
//   const cookieStore = await cookies() // Add await here
//   const userId = cookieStore.get('user-id')?.value
//   return mockUsers.find((user) => user.id === userId) || null
// }

// export async function login(email: string, password: string) {
//   const user = mockUsers.find((u) => u.email === email && u.password === password)

//   if (user) {
//     ;(await cookies()).set('user-id', user.id, {
//       // Add await here
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       maxAge: 60 * 60 * 24 * 7, // 1 week
//       path: '/',
//     })
//     return user
//   }
//   return null
// }

// export async function logout() {
//   ;(await cookies()).delete('user-id') // Add await here
// }

// app/lib/session.ts
'use server'

import { cookies } from 'next/headers'

type User = {
  id: string
  name: string
  role: 'admin' | 'user'
  email: string
  password: string
}

const mockUsers: User[] = [
  { id: '1', name: 'Admin', email: 'admin@example.com', role: 'admin', password: '1' },
  { id: '2', name: 'User', email: 'user@example.com', role: 'user', password: '1' },
]

export async function getSession() {
  const cookieStore = await cookies()
  const userId = cookieStore.get('user-id')?.value
  return mockUsers.find((user) => user.id === userId) || null
}

export async function login(email: string, password: string) {
  // Find user by email and verify password
  const user = mockUsers.find((u) => u.email === email && u.password === password)

  if (user) {
    const cookieStore = await cookies()
    cookieStore.set('user-id', user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    })
    return user
  }
  return null
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('user-id')
}
