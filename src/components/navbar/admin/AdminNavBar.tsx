'use client'

import { icon } from '@/components/Icon'
import NavItem from '@/components/NavItem'
import { useAuth } from '@/context/AuthContext'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

type HeaderProps = {
  logout: () => void
  isCollapsed: boolean
  setIsCollapsed: (value: boolean) => void
}

const AdminNavBar = ({ logout, isCollapsed, setIsCollapsed }: HeaderProps) => {
  const pathname = usePathname()
  const { user } = useAuth()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768) // md breakpoint
      if (window.innerWidth < 768) {
        setIsCollapsed(true)
      }
    }

    // Set initial state
    handleResize()

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [setIsCollapsed])

  const toggleSidebar = () => {
    if (isMobile) {
      setIsCollapsed(true) // Always collapse on mobile when toggling
    } else {
      setIsCollapsed(!isCollapsed)
    }
  }

  const isActive = (path: string, exact = false) => {
    return exact ? pathname === path : pathname.startsWith(path)
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const toggleProfileDropdown = () => setIsProfileOpen(!isProfileOpen)

  const handleLogout = async () => {
    logout()
    setIsProfileOpen(false)
  }

  // Function to handle navigation with error checking
  const handleNavigation = async (path: string) => {
    try {
      // Attempt to navigate to the path
      await router.push(path)
      // Check if the page exists by verifying the pathname after navigation
      if (pathname !== path) {
        router.push('/not-found')
      }
    } catch (error) {
      // If navigation fails, redirect to not-found page
      router.push('/not-found')
    }
  }

  return (
    <nav
      className={`fixed left-0 top-0 h-full ${
        isCollapsed ? 'w-16 md:w-20' : 'w-fit'
      } bg-[#062D74] text-white shadow-lg flex flex-col transition-all duration-300 ease-in-out z-50`}
    >
      {/* Logo Section */}
      <div
        className={`flex items-center ${
          isCollapsed ? 'justify-center' : 'justify-center mx-5'
        } my-4 gap-5`}
      >
        <Link href="/dashboard" className="flex items-center">
          <Image
            src="/img/logo.png"
            alt="Company Logo"
            width={isCollapsed ? 48 : 64}
            height={isCollapsed ? 48 : 64}
            className={`${isCollapsed ? 'w-12 h-12' : 'w-16 h-16'}`}
            priority
          />
          {!isCollapsed && (
            <Image
              src="/img/text-logo.png"
              alt="Company Name"
              width={200}
              height={50}
              className="hidden sm:block h-10 w-auto ml-2"
              priority
            />
          )}
        </Link>
        {!isMobile && (
          <button
            onClick={toggleSidebar}
            className={`p-0.5 rounded-md text-gray-400  ${
              isCollapsed
                ? 'text-xl absolute top-8 -right-7 hover:text-[#062D74]'
                : 'text-xl hover:text-white'
            }`}
            aria-label="Collapse sidebar"
          >
            {!isCollapsed ? <icon.collapseSidebar /> : <icon.expandSidebar />}
          </button>
        )}
      </div>

      <div className="border-t border-[#878787]"></div>
      {/* Scrollable Navigation Items */}
      <div
        className={`flex flex-col gap-1 py-2 px-2 mx-2 flex-grow overflow-y-auto scrollbarHidden ${
          isCollapsed ? 'items-center justify-center' : ''
        }`}
      >
        <NavItem
          icon={<icon.dashboard />}
          text="Dashboard"
          link="/dashboard"
          active={isActive('/dashboard')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.taskManagement />}
          text="Task Management"
          link="/tasks"
          active={isActive('/tasks')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.documentManagement />}
          text="Document Management"
          link="/knowledge-base"
          active={isActive('/knowledge-base')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.moduleManagement />}
          text="Module Management"
          link="/courses"
          active={isActive('/courses')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.pathManagement />}
          text="Path Management"
          link="/learning-paths"
          active={isActive('/learning-paths')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.roleManagement />}
          text="Role Management"
          link="/role-management"
          active={isActive('/role-management')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.userManagement />}
          text="User Management"
          link="/users"
          active={isActive('/users')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.testManagement />}
          text="Test Management"
          link="/tests"
          active={isActive('/tests')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.faqManagement />}
          text="FAQ Management"
          link="/faq"
          active={isActive('/faq')}
          collapsed={isCollapsed}
        />
        <div className="my-2 border-t border-blue-600"></div>
        <NavItem
          icon={<icon.reportCenter />}
          text="Report Center"
          link="/reports"
          active={isActive('/reports')}
          collapsed={isCollapsed}
        />
        <NavItem
          icon={<icon.settings />}
          text="Settings"
          link="/settings"
          active={isActive('/admin/settings')}
          collapsed={isCollapsed}
        />
      </div>
      <div className="border-t border-[#878787]"></div>

      {/* Profile Section */}
      <div className="flex-shrink-0 flex flex-col items-center my-4">
        {user && (
          <div className="relative" ref={profileRef}>
            <button
              onClick={toggleProfileDropdown}
              className="flex flex-row items-center focus:outline-none"
              id="user-menu"
              aria-haspopup="true"
            >
              <div className="flex items-center justify-center">
                <div
                  className={`${
                    isCollapsed ? 'h-10 w-10' : 'h-12 w-12'
                  } rounded-full bg-white border-4 border-blue-700 flex items-center justify-center`}
                >
                  <div
                    className={`${
                      isCollapsed ? 'h-8 w-8' : 'h-9 w-9'
                    } rounded-full bg-blue-200 flex items-center justify-center overflow-hidden border-2 border-white`}
                  >
                    {user.avatar ? (
                      <Image
                        src={user.avatar}
                        alt="User profile"
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-[#062D74] font-bold text-sm">
                        {user.name?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              {!isCollapsed && (
                <div className="flex flex-col ml-3 text-left">
                  <p className="text-sm font-medium text-white">{user.name || 'User'}</p>
                  <p className="text-xs font-light text-gray-200">{user.role || 'Member'}</p>
                </div>
              )}
            </button>

            {isProfileOpen && (
              <div
                className={`origin-bottom absolute ${
                  isCollapsed ? 'left-14' : 'left-0'
                } bottom-16 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50`}
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="user-menu"
              >
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                >
                  Your Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  role="menuitem"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default AdminNavBar
