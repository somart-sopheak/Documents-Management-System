import { icon } from '@/components/Icon';
import NavItem from '@/components/NavItem';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import styles from './UserNavBar.module.css';

type HeaderProps = {
  logout: () => void;
};

const AdminNavBar = ({ logout }: HeaderProps) => {
  const pathname = usePathname();
  const { user } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Helper function to check active state
  const isActive = (path: string, exact = false) => {
    return exact ? pathname === path : pathname.startsWith(path);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleProfileDropdown = () => setIsProfileOpen(!isProfileOpen);

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
  };

  return (
    <nav className="fixed left-0 top-0 h-full w-80 bg-[#062D74] text-white shadow-lg flex flex-col">
      {/* Logo Section */}
      <div className="flex items-center flex-shrink-0 mx-5 my-5">
        <Link href="/dashboard" className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/images/logo.png"
            alt="Company Logo"
            width={64}
            height={64}
            className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
            priority
          />
          <Image
            src="/images/text-logo.png"
            alt="Company Name"
            width={200}
            height={50}
            className="hidden sm:block h-10 w-auto"
            priority
          />
        </Link>
      </div>
      <div className="border-t border-[#878787]"></div>

      {/* Scrollable Navigation Items */}
      <div
        className={`${styles.scrollbarHidden} flex flex-col gap-1 py-2 px-2 mx-2 flex-grow overflow-y-auto`}
      >
        <NavItem icon={<icon.dashboard />} text="Dashboard" link="/dashboard" active={true} />
        <NavItem
          icon=<icon.pathManagement />
          text="Learning Path"
          link="/user/learning-paths"
          active={isActive('/user/learning-paths')}
        />
        <NavItem
          icon=<icon.documentManagement />
          text="Knowledge Base"
          link="/user/documents"
          active={isActive('/user/documents')}
        />
        <NavItem
          icon=<icon.taskManagement />
          text="My Task"
          link="/user/tasks"
          active={isActive('/user/tasks')}
        />
        <NavItem
          icon=<icon.testManagement />
          text="Skill Test"
          link="/user/tests"
          active={isActive('/user/tests')}
        />
        <NavItem
          icon=<icon.faqManagement />
          text="FAQ"
          link="/admin/faq"
          active={isActive('/admin/faq')}
        />
        <NavItem
          icon=<icon.bookmark />
          text="Bookmarks"
          link="/user/reports"
          active={isActive('/user/reports')}
        />
      </div>
      <div className="border-t border-[#878787]"></div>

      {/* Profile Section */}
      <div className="flex-shrink-0 flex flex-col my-5 pl-2">
        {user && (
          <div className="relative flex flex-col items-start justify-center ml-5" ref={profileRef}>
            {/* User Profile with 2-layer avatar */}
            <button
              onClick={toggleProfileDropdown}
              className="flex flex-row items-center justify-center gap-3 focus:outline-none"
              id="user-menu"
              aria-haspopup="true"
            >
              <div className="flex items-center justify-center">
                {/* Outer Layer */}
                <div className="h-14 w-14 rounded-full bg-white border-4 border-blue-700 flex items-center justify-center">
                  {/* Inner Layer */}
                  <div className="h-11 w-11 rounded-full bg-blue-200 flex items-center justify-center overflow-hidden border-2 border-white">
                    {user.avatar ? (
                      <Image
                        src={user.avatar}
                        alt="User profile"
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-[#062D74] font-bold text-lg">
                        {user.name?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex flex-col mt-0 text-left">
                <p className="text-sm font-medium text-white">{user.name || 'User'}</p>
                <p className="text-xs font-light text-gray-200">{user.role || 'Member'}</p>
              </div>
            </button>

            {/* Dropdown Menu (opens above) */}
            {isProfileOpen && (
              <div
                className="origin-bottom absolute bottom-16 left-0 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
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
                <Link
                  href="/settings"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                >
                  Settings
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
  );
};

export default AdminNavBar;
