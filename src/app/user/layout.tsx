'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSidebar } from '@/context/SidebarContext'

import { useAuth } from '@/context/AuthContext'
import UserNavBar from '@/components/navbar/user/UserNavBar'
import { ReactNode } from 'react'

export default function DashboardPage({ children }: { children: ReactNode }) {
  const { user, logout, isLoading } = useAuth()
  const router = useRouter()
  const { isCollapsed, setIsCollapsed } = useSidebar()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">Loading...</div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col">
      <div className="flex flex-1">
        <div className="flex-shrink-0">
          <UserNavBar logout={logout} />
        </div>

        <div className={`flex-1 ${isCollapsed ? 'pl-20' : 'pl-[315px]'} overflow-auto`}>
          {children}
        </div>
      </div>
    </div>
  )
}
