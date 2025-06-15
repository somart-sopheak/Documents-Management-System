// app/knowledge-base/page.tsx
'use client'

import { useSidebar } from '@/context/SidebarContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuth, UserRole } from '../../context/AuthContext'
import AdminDocumentManagement from '@/components/knowledgeBase/admin/AdminKnowledgeBase'
import AdminNavBar from '@/components/navbar/admin/AdminNavBar'
import UserNavBar from '@/components/navbar/user/UserNavBar'

export default function KnowledgeBasePage() {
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
        <div className={`flex-1 overflow-auto ${isCollapsed ? 'pl-20' : 'pl-[315px]'}`}>
          <div>{isAdmin ? <AdminDocumentManagement /> : <UserNavBar logout={logout} />}</div>
        </div>
      </div>
    </div>
  )
}
