'use client'

import SettingManagement from '@/components/settingManagement'
import { useSidebar } from '@/context/SidebarContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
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

  const isAdmin = user && user.role === UserRole.ADMIN

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col">
      <div className="flex flex-1">
        {/* Sidebar on the left */}
        <div className="flex-shrink-0">
          {isAdmin ? (
            <AdminNavBar
              logout={logout}
              isCollapsed={isCollapsed}
              setIsCollapsed={setIsCollapsed}
            />
          ) : (
            <UserNavBar logout={logout} />
          )}
        </div>
        {/* Main Content Area fills available space */}
        <div className={`flex-1 ${isCollapsed ? 'pl-20' : 'pl-[315px]'} overflow-auto`}>
          <div>{isAdmin ? <SettingManagement /> : user && <UserDashboard user={user} />}</div>
        </div>
      </div>
    </div>
  )
}
