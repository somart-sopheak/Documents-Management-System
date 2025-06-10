import Link from 'next/link'
import { ReactNode } from 'react'

type NavItemProps = {
  icon: ReactNode // Changed to string for SVG content
  text: string
  link?: string
  active?: boolean
  collapsed?: boolean
}

export default function NavItem({
  icon,
  text,
  link = '#',
  active = false,
  collapsed,
}: NavItemProps) {
  return (
    <Link
      href={link}
      aria-current={active ? 'page' : undefined}
      className={`
        flex flex-row items-center gap-2 px-2 py-1 rounded-lg
        transition-all duration-150 ease-in-out
        ${active ? 'text-red-500' : 'text-gray-300 hover:bg-blue-700 hover:text-white'}
        no-underline
        group
      `}
    >
      <span
        className={`
          w-10 h-10 flex-shrink-0 flex items-center justify-center
          ${active ? 'text-red-500' : 'text-gray-400'}
          transition-colors duration-150
          text-2xl
        `}
      >
        {icon}
      </span>
      {!collapsed && <span className="ml-3 whitespace-nowrap">{text}</span>}
    </Link>
  )
}
