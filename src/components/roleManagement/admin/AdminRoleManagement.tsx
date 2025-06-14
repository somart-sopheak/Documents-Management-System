/* eslint-disable @typescript-eslint/no-unused-vars */
import FilterComponent from '@/components/Filter'
import { icon } from '@/components/Icon'
import { roleData, userData } from '@/data/SampleData'
import Image from 'next/image'
import { useRef, useState } from 'react'
import CreateRoleModal, { RoleModalData } from '../CreateRoleModal'

// Type Definitions
type Role = {
  id: number
  name: string
  accessible: number
  member: number
  status: 'Active' | 'Inactive'
  lastModify: string
}

type FilterConfig = {
  key: string
  label: string
  type: 'dropdown' | 'number'
  defaultValue?: string | number
  options?: Array<{ value: string | number; label: string }>
}

type MenuItem = {
  id: string
  title: string
  hasSubmenu: boolean
  submenuItems?: Array<{ title: string }>
}

type CollapsibleMenuProps = {
  menuItems?: MenuItem[]
  title?: string
  className?: string
  onItemClick?: (item: MenuItem, subItem: { title: string } | null) => void
  defaultExpanded?: Record<string, boolean>
  singleExpanded?: boolean
}

const AdminRoleManagement = () => {
  const [activeFilters, setActiveFilters] = useState<Record<string, unknown>>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Admin')
  const filterRef = useRef<{ resetFilters: () => void; resetSingleFilter: (key: string) => void }>(
    null
  )
  const [openDropdown, setOpenDropdown] = useState<number | null>(null)
  const [roles, setRoles] = useState(roleData)
  const users = userData
  const tabs = ['Admin', 'Leaner']

  const filterConfig: FilterConfig[] = [
    {
      key: 'role',
      label: 'Role',
      type: 'dropdown',
      defaultValue: 'All',
      options: [
        { value: 'All', label: 'All' },
        ...[...new Set(roles.map((role) => role.name))].map((name) => ({
          value: name,
          label: name,
        })),
      ],
    },
    {
      key: 'member',
      label: 'Member',
      type: 'number',
      defaultValue: 0,
    },
    {
      key: 'accessible',
      label: 'Accessible',
      type: 'number',
      defaultValue: 0,
    },
    {
      key: 'status',
      label: 'Status',
      type: 'dropdown',
      defaultValue: 'All',
      options: [
        { value: 'All', label: 'All' },
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
    {
      key: 'lastModify',
      label: 'Last Modify',
      type: 'dropdown',
      defaultValue: 'Today',
      options: [
        { value: 'Today', label: 'Today' },
        { value: 'Yesterday', label: 'Yesterday' },
        { value: 'Last Week', label: 'Last Week' },
        { value: 'Last Month', label: 'Last Month' },
      ],
    },
  ]

  // Filter handlers
  const handleApplyFilter = (filters: Record<string, unknown>) => {
    setActiveFilters(filters)
  }

  const handleClearAll = () => {
    setActiveFilters({})
    if (filterRef.current) {
      filterRef.current.resetFilters()
    }
  }

  const filteredRoles = roles.filter((role) => {
    // Search filter
    if (searchTerm && !role.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    // Role filter
    if (activeFilters.role && activeFilters.role !== 'All' && role.name !== activeFilters.role) {
      return false
    }

    // Member filter
    if (
      activeFilters.member !== undefined &&
      activeFilters.member !== '' &&
      role.member !== Number(activeFilters.member)
    ) {
      return false
    }

    // Accessible filter
    if (
      activeFilters.accessible !== undefined &&
      activeFilters.accessible !== '' &&
      role.accessible !== Number(activeFilters.accessible)
    ) {
      return false
    }

    // Status filter
    if (
      activeFilters.status &&
      activeFilters.status !== 'All' &&
      role.status !== activeFilters.status
    ) {
      return false
    }

    // Last modify filter
    if (activeFilters.lastModify && activeFilters.lastModify !== 'Today') {
      const currentDate = new Date()
      currentDate.setHours(0, 0, 0, 0) // Normalize to midnight
      const roleModifyDate = new Date(role.lastModify)
      roleModifyDate.setHours(0, 0, 0, 0) // Normalize to midnight
      const diffTime = currentDate.getTime() - roleModifyDate.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      switch (activeFilters.lastModify) {
        case 'Yesterday':
          return diffDays === 1
        case 'Last Week':
          return diffDays >= 2 && diffDays <= 7
        case 'Last Month':
          return diffDays >= 2 && diffDays <= 30
        default:
          return true
      }
    }

    return true
  })

  const [selectedRoles, setSelectedRoles] = useState<Set<number>>(new Set())

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      // Select all roles
      const allRoleIds = new Set(roles.map((role) => role.id))
      setSelectedRoles(allRoleIds)
    } else {
      // Deselect all roles
      setSelectedRoles(new Set())
    }
  }

  const handleSelectRole = (roleId: number, checked: boolean) => {
    const newSelectedRoles = new Set(selectedRoles)
    if (checked) {
      newSelectedRoles.add(roleId)
    } else {
      newSelectedRoles.delete(roleId)
    }
    setSelectedRoles(newSelectedRoles)
  }

  const handleRoleSubmit = (formData: RoleModalData) => {
    setRoles((prevRoles) => [
      ...prevRoles,
      {
        id: prevRoles.length + 1,
        name: formData.roleName,
        accessible: Object.values(formData.permissions).filter((p) => p.module === true).length,
        member: formData.member.length,
        status: formData.status ? 'Active' : 'Inactive',
        lastModify: new Date().toISOString().split('T')[0],
      },
    ])
    setIsModalOpen(false)
  }

  const isAllSelected = selectedRoles.size === roles.length && roles.length > 0
  const isIndeterminate = selectedRoles.size > 0 && selectedRoles.size < roles.length

  const toggleStatus = (roleId: number) => {
    setRoles((prevRoles) =>
      prevRoles.map((role) =>
        role.id === roleId
          ? { ...role, status: role.status === 'Active' ? 'Inactive' : 'Active' }
          : role
      )
    )
  }

  const handleAccessibleChange = (roleId: number, newAccessible: string) => {
    // Implement logic to update the accessible value for the role
    console.log(`Updating role ${roleId} to accessible: ${newAccessible}`)
    setOpenDropdown(null)
  }

  const handleAction = (roleId: number, action: 'view' | 'edit' | 'delete') => {
    console.log(`Action ${action} on role ${roleId}`)
    // Implement your action logic here
  }

  const CollapsibleMenu: React.FC<CollapsibleMenuProps> = ({
    menuItems = [],
    title = 'Module',
    className = '',
    onItemClick = () => {},
    defaultExpanded = {},
    singleExpanded = false,
  }) => {
    const [expandedSections, setExpandedSections] = useState(defaultExpanded)

    const toggleSection = (section: string) => {
      setExpandedSections((prev) => {
        if (singleExpanded) {
          if (prev[section]) {
            return {}
          } else {
            return { [section]: true }
          }
        } else {
          return {
            ...prev,
            [section]: !prev[section],
          }
        }
      })
    }

    const handleItemClick = (item: MenuItem, subItem: { title: string } | null = null) => {
      onItemClick?.(item, subItem)
    }

    return (
      <div
        className={`w-80 bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 ${className}`}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        </div>

        {/* Menu Items */}
        <div className="divide-y divide-gray-200">
          {menuItems.map((item) => (
            <div key={item.id} className="bg-white">
              {/* Main Menu Item */}
              <button
                onClick={() => {
                  if (item.hasSubmenu) {
                    toggleSection(item.id)
                  } else {
                    handleItemClick(item)
                  }
                }}
                className="w-full px-6 py-3 text-sm text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-150"
              >
                <span className="text-gray-700">{item.title}</span>
                {item.hasSubmenu && (
                  <svg
                    className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${
                      expandedSections[item.id] ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                )}
              </button>

              {/* Submenu Items */}
              {item.hasSubmenu && expandedSections[item.id] && (
                <div className="bg-gray-100">
                  {item.submenuItems && item.submenuItems.length > 0 ? (
                    item.submenuItems.map((subItem, index) => (
                      <button
                        key={index}
                        onClick={() => handleItemClick(item, subItem)}
                        className="w-full text-left text-sm block px-12 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors duration-150"
                      >
                        {subItem.title}
                      </button>
                    ))
                  ) : (
                    <div className="px-12 py-3 text-gray-400 text-sm">No items available</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-screen flex flex-col gap-3 text-[#6B7280] px-10">
      <div className="sticky top-0 z-10 pt-5">
        <h2 className="text-3xl text-black font-bold my-3">Role Management</h2>
        {/* Search Section */}
        <div className="flex flex-col">
          <div className="flex flex-row w-full items-center gap-10">
            <div className="flex flex-row gap-2 flex-1">
              {/* Search Field */}
              <div className="flex items-center border border-[#E5E7EB] rounded-lg px-3 py-2 bg-white flex-1">
                <span className="text-[#ABABAB] mr-2" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <span className="h-6 border-l mx-2 border-[#ABABAB]" aria-hidden="true"></span>
                <input
                  type="text"
                  id="search-roles"
                  placeholder="Type a word for search"
                  className="outline-none flex-1 bg-transparent placeholder:text-[#ABABAB] text-[#6B7280]"
                  aria-label="Search roles"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {/* Add Filter Button */}
              <FilterComponent
                ref={filterRef} // Attach the ref
                title="Filter Roles"
                filterConfig={filterConfig}
                onApplyFilter={handleApplyFilter}
                activeFilters={activeFilters}
                onClearAll={handleClearAll}
                buttonText={
                  Object.keys(activeFilters).length > 0
                    ? `Filter (${Object.keys(activeFilters).length})`
                    : 'Add Filter'
                }
                buttonIcon={icon.filterPlus}
                buttonClassName={
                  Object.keys(activeFilters).length > 0 ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                }
              />
            </div>
            {/* Add Role Button */}
            <button
              className="relative flex items-center justify-center gap-2 overflow-hidden bg-blue-600 px-4 py-2 rounded-md font-medium text-white transition-all duration-300 before:absolute before:inset-0 before:border-0 before:border-white before:duration-100 before:ease-linear hover:bg-white hover:text-blue-600 hover:shadow-md hover:shadow-blue-300 hover:before:border-[25px] group"
              onClick={() => setIsModalOpen(true)} // This opens the modal
            >
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="relative z-10"
              >
                <path d="M12 4v16m8-8H4" />
              </svg>
              <span className="relative z-10">Add Role</span>
            </button>

            <CreateRoleModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onSubmit={handleRoleSubmit}
            />
          </div>
          {/* Active Filters Display */}
          {Object.keys(activeFilters).length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-sm text-gray-600 font-medium">Active Filters:</span>
              {Object.entries(activeFilters).map(([key, value]) => {
                // Skip empty or default values
                if (!value || value === 'All' || value === 0 || value === '') return null

                return (
                  <div
                    key={key}
                    className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    <span>
                      {key === 'role'
                        ? 'Role'
                        : key === 'status'
                        ? 'Status'
                        : key === 'member'
                        ? 'Member'
                        : key === 'accessible'
                        ? 'Accessible'
                        : key === 'lastModify'
                        ? 'Last Modify'
                        : key}
                      : {String(value)}
                    </span>
                    <button
                      onClick={() => {
                        const newFilters = { ...activeFilters }
                        delete newFilters[key]
                        setActiveFilters(newFilters)
                        if (filterRef.current) {
                          filterRef.current.resetSingleFilter(key)
                        }
                      }}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                      title={`Remove ${key} filter`}
                    >
                      {<icon.closeSign />}
                    </button>
                  </div>
                )
              })}
              <button
                onClick={handleClearAll}
                className="text-red-600 hover:text-red-800 text-sm font-medium ml-2"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tabs for Status */}
      <div className="flex flex-row gap-3 bg-[#e5e6e7] p-1.5 items-center w-fit rounded-md mt-3 text-sm">
        {tabs.map((tab) => (
          <span
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1 cursor-pointer rounded-md transition-colors ${
              activeTab === tab ? 'bg-white text-black' : 'hover:bg-white'
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      {/* Table Section */}
      <div className="flex-1 overflow-y-auto p-4 bg-white rounded-lg mb-4 scrollbarHidden">
        <div className="w-full h-full bg-white rounded-lg border border-[#E5E7EB]">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-[#F5F9FA] text-[#6B7280] text-sm">
                <th className="py-3 px-2 text-center w-fit">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = isIndeterminate
                    }}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    aria-label="Select all roles"
                    title="Select all roles"
                  />
                </th>
                <th className="px-2 py-3 w-fit">ID</th>
                <th className="px-2 py-3">Role Name</th>
                <th className="px-2 py-3 text-center w-fit">Accessible</th>
                <th className="px-2 py-3 text-center w-fit">Member</th>
                <th className="px-2 py-3 text-center w-fit">Status</th>
                <th className="px-2 py-3 text-center w-fit">Last Modified</th>
                <th className="px-2 py-3 text-center w-fit">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoles.map((role) => (
                <tr className="border-t border-[#E5E7EB]" key={role.id}>
                  <td className="py-3 px-2 text-center w-fit">
                    <input
                      type="checkbox"
                      checked={selectedRoles.has(role.id)}
                      onChange={(e) => handleSelectRole(role.id, e.target.checked)}
                      aria-label={`Select ${role.name} role`}
                      title={`Select ${role.name} role`}
                    />
                  </td>
                  <td className="px-2 py-3 w-fit">{role.id}</td>
                  <td className="px-2 py-3">{role.name}</td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="relative group inline-block">
                      <button
                        type="button"
                        className="flex items-center justify-between rounded px-2 py-1 bg-white text-[#6B7280] text-sm gap-3 mx-auto"
                        aria-label={`Accessible level for ${role.name} role`}
                        title={`Accessible level for ${role.name} role`}
                      >
                        <span>{role.accessible}</span>
                        {role.accessible !== 0 && (
                          <span className="transition-transform duration-200 group-hover:rotate-180">
                            {<icon.chevronDown />}
                          </span>
                        )}
                      </button>
                      <div className="absolute left-1/2 -translate-x-1/2 mt-1 z-10 hidden group-hover:block">
                        <CollapsibleMenu
                          className="w-80 max-h-96 overflow-y-auto scrollbarHidden"
                          title="Access Permissions"
                          singleExpanded={true}
                          defaultExpanded={{}}
                          menuItems={[
                            {
                              id: 'user-management',
                              title: 'User Management',
                              hasSubmenu: true,
                              submenuItems: [
                                { title: 'Create Users' },
                                { title: 'Edit Users' },
                                { title: 'Delete Users' },
                                { title: 'View Users' },
                              ],
                            },
                            {
                              id: 'role-management',
                              title: 'Role Management',

                              hasSubmenu: true,
                              submenuItems: [
                                { title: 'Create Roles' },
                                { title: 'Edit Roles' },
                                { title: 'Delete Roles' },
                                { title: 'Assign Roles' },
                              ],
                            },
                            {
                              id: 'system-settings',
                              title: 'System Settings',
                              hasSubmenu: true,
                              submenuItems: [
                                { title: 'General Settings' },
                                { title: 'Security Settings' },
                                { title: 'Backup & Restore' },
                              ],
                            },
                            {
                              id: 'reports',
                              title: 'Reports & Analytics',
                              hasSubmenu: true,
                              submenuItems: [
                                { title: 'User Reports' },
                                { title: 'Activity Logs' },
                                { title: 'System Reports' },
                              ],
                            },
                            {
                              id: 'api-access',
                              title: 'API Access',
                              hasSubmenu: false,
                            },
                          ]}
                          onItemClick={(item, subItem) => {
                            if (subItem) {
                              console.log(
                                `Selected: ${item.title} -> ${subItem.title} for role ${role.id}`
                              )
                            } else {
                              console.log(`Selected: ${item.title} for role ${role.id}`)
                            }
                            // Update the role's accessible permissions here
                            handleAccessibleChange(
                              role.id,
                              subItem ? `${item.title}: ${subItem.title}` : item.title
                            )
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="relative group inline-block">
                      <button
                        type="button"
                        className="flex items-center justify-between rounded px-2 py-1 bg-white text-[#6B7280] text-sm gap-3 mx-auto"
                        aria-label={`View members for ${role.name} role`}
                        title={`View members for ${role.name} role`}
                      >
                        <span>{role.member}</span>
                        {role.member !== 0 && (
                          <span className="transition-transform duration-200 group-hover:rotate-180">
                            {<icon.chevronDown />}
                          </span>
                        )}
                      </button>
                      <div className="absolute left-1/2 -translate-x-1/2 mt-1 w-60 bg-white rounded-lg shadow-sm border border-[#E5E7EB] z-10 hidden group-hover:block">
                        <ul className="h-48 py-2 overflow-y-auto text-gray-700">
                          {users.map((user) => (
                            <li key={user.id}>
                              <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-100">
                                {user.img ? (
                                  <Image
                                    src={user.img}
                                    alt={`${user.name} image`}
                                    width={64}
                                    height={64}
                                    className="w-6 h-6 me-2 rounded-full"
                                    priority
                                  />
                                ) : (
                                  <svg
                                    className="w-6 h-6 me-2 text-gray-400"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                                  </svg>
                                )}
                                {user.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#"
                          className="flex items-center p-3 text-sm font-medium text-blue-600 border-t border-gray-200 rounded-b-lg bg-gray-50 hover:bg-gray-100 hover:underline"
                        >
                          <svg
                            className="w-4 h-4 me-2"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 18"
                          >
                            <path d="M6.5 9a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM8 10H5a5.006 5.006 0 0 0-5 5v2a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2a5.006 5.006 0 0 0-5-5Zm11-3h-2V5a1 1 0 0 0-2 0v2h-2a1 1 0 1 0 0 2h2v2a1 1 0 0 0 2 0V9h2a1 1 0 1 0 0-2Z" />
                          </svg>
                          Add new user
                        </a>
                      </div>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={role.status === 'Active'}
                        onChange={() => toggleStatus(role.id)}
                        className="sr-only peer"
                        aria-label={`Toggle status for ${role.name} role`}
                      />
                      <div
                        className={`
                    relative w-13 h-7 rounded-full after:content-['']
                    after:absolute after:top-0.5 after:left-0.5
                    after:rounded-full after:w-5 after:h-5 after:transition-all
                    peer-checked:after:translate-x-6 cursor-pointer border-2
                    ${
                      role.status === 'Active'
                        ? 'bg-[#DCFCE7] border-[#15803D] after:bg-[#15803D]'
                        : 'bg-[#FEE2E2] border-[#B91C1C] after:bg-[#B91C1C]'
                    }
                  `}
                        onClick={() => toggleStatus(role.id)}
                      ></div>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center w-fit">{role.lastModify}</td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="relative group inline-block">
                      <button
                        type="button"
                        className="flex items-center justify-center rounded px-2 py-1 bg-white text-[#6B7280] text-sm"
                        aria-label={`Actions for ${role.name} role`}
                        title={`Actions for ${role.name} role`}
                      >
                        {<icon.actionIcon />}
                      </button>
                      <div className="absolute right-0 mt-1 w-max bg-white border border-[#E5E7EB] rounded-lg shadow-lg z-10 hidden group-hover:block">
                        <div className="py-1">
                          <button
                            className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            onClick={() => handleAction(role.id, 'view')}
                          >
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                            View
                          </button>
                          <button
                            className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            onClick={() => handleAction(role.id, 'edit')}
                          >
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                            Edit
                          </button>
                          <button
                            className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                            onClick={() => handleAction(role.id, 'delete')}
                          >
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination/Footer */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-[#E5E7EB] text-sm">
            <div>
              Showing{' '}
              <span className="font-medium">
                {filteredRoles.length > 0 ? '1' : '0'}-{filteredRoles.length}
              </span>{' '}
              of <span className="font-medium">{roles.length}</span> Roles
              {Object.keys(activeFilters).length > 0 && (
                <span className="text-blue-600 ml-2">({filteredRoles.length} filtered)</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                className="p-2 rounded border bg-[#062D74] text-white hover:bg-[#0a57e3]"
                disabled
                aria-label="Previous page"
                title="Previous page"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button className="px-3 py-1 rounded border  bg-[#062D74] text-white font-medium">
                1
              </button>
              <button className="px-3 py-1 text-[#4B5563] font-medium hover:bg-[#0a57e3] hover:text-white">
                2
              </button>
              <button
                className="p-2 rounded border bg-[#062D74] text-white hover:bg-[#0a57e3]"
                aria-label="Next page"
                title="Next page"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminRoleManagement
