import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default function Home() {
  const user = getSession()

  if (!user) {
    redirect('/login')
  }

  redirect('/dashboard')
}

// // app/page.tsx
// import { redirect } from 'next/navigation'

// export const dynamic = 'force-dynamic'

// export default async function Home() {
//   try {
//     const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/session`)
//     if (!response.ok) {
//       redirect('/login')
//     }
//     redirect('/dashboard')
//   } catch (error) {
//     console.log(error)
//     redirect('/login')
//   }
// }

// import { redirect } from 'next/navigation'

// export const dynamic = 'force-dynamic'

// export default async function Home() {
//   try {
//     const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/session`)
//     if (!response.ok) {
//       redirect('/login')
//     }
//     redirect('/dashboard')
//   } catch (error) {
//     console.error('Session check failed:', error)
//     redirect('/login')
//   }
// }
