import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default function Home() {
  const user = getSession()

  if (!user) {
    redirect('/login')
  }

  redirect('/dashboard')
}
