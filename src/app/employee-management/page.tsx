//app/employee-management.tsx
'use client'

import AdminEmployeeManagement from '@/components/employeeManagement/admin/EmployeeManagement'
import AdminNavBar from '@/components/navbar/admin/AdminNavBar'
import { useAuth, UserRole } from '@/context/AuthContext'
import { useSidebar } from '@/context/SidebarContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function EmployeeManagementPage() {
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
              <AdminEmployeeManagement />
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
