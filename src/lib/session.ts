// app/lib/session.ts
'use server'

import { cookies } from 'next/headers'

type User = {
  id: string
  name: string
  role: 'admin' | 'user'
  email: string
}

const mockUsers: User[] = [
  { id: '1', name: 'Admin', email: 'admin@example.com', role: 'admin' },
  { id: '2', name: 'User', email: 'user@example.com', role: 'user' },
]

export async function getSession() {
  const userId = (await cookies()).get('user-id')?.value
  return mockUsers.find((user) => user.id === userId) || null
}

export async function login(email: string, password: string) {
  // In a real app, you would verify the password here
  const user = mockUsers.find((u) => u.email === email)
  if (user) {
    ;(await cookies()).set('user-id', user.id)
    return user
  }
  return null
}

export async function logout() {
  ;(await cookies()).delete('user-id')
}
