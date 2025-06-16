'use client'

import { useSidebar } from '@/context/SidebarContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import AdminDashboard from '../../components/dashboard/admin/AdminDashBoard'
import UserDashboard from '../../components/dashboard/user'
import AdminNavBar from '../../components/navbar/admin/AdminNavBar'
import UserNavBar from '../../components/navbar/user/UserNavBar'
import { useAuth, UserRole } from '../../context/AuthContext'

export default function DashboardPage() {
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

  const renderContent = () => {
    if (!user) return null

    switch (user.role) {
      case UserRole.ADMIN:
        return (
          <>
            <AdminNavBar
              logout={logout}
              isCollapsed={isCollapsed}
              setIsCollapsed={setIsCollapsed}
            />
            <div
              className={`flex-1 ${
                isCollapsed ? 'pl-20' : 'pl-[315px]'
              } overflow-hidden custom-scrollbar`}
            >
              <AdminDashboard />
            </div>
          </>
        )
      case UserRole.USER:
        return (
          <>
            <UserNavBar logout={logout} />
            <div className="flex-1 overflow-hidden custom-scrollbar">
              <UserDashboard user={user} />
            </div>
          </>
        )
      default:
        return null // Fallback for unexpected roles
    }
  }

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col overflow-hidden">
      <div className="flex flex-1">{renderContent()}</div>
    </div>
  )
}
