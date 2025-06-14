//app/module-management.tsx
'use client'

import AdminModuleManagement from '@/components/moduleManagement/admin/AdminModuleManagement'
import AdminNavBar from '@/components/navbar/admin/AdminNavBar'
import { useAuth, UserRole } from '@/context/AuthContext'
import { useSidebar } from '@/context/SidebarContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function ModuleManagementPage() {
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

  if (!isAdmin) {
    // If not admin, redirect or show a message
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div>
          <h2 className="text-xl font-semibold mb-4">Access Denied</h2>
          <p>You do not have permission to view this page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col">
      <div className="flex flex-1">
        {/* Sidebar on the left */}
        <div className="flex-shrink-0">
          <AdminNavBar logout={logout} isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
        </div>
        {/* Main Content Area fills available space */}
        <div
          className={`flex-1 overflow-auto custom-scrollbar ${
            isCollapsed ? 'pl-20' : 'pl-[315px]'
          }`}
        >
          <div>
            <AdminModuleManagement />
          </div>
        </div>
      </div>
    </div>
  )
}
