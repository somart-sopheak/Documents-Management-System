'use client'

import FilterComponent from '@/components/Filter'
import { icon } from '@/components/Icon'
import {
  Permission,
  permissionModuleData,
  permissionModuleKeys,
  reportModuleData,
  reportModuleKeys,
  roleData,
} from '@/data/SampleData'
import { useEffect, useRef, useState } from 'react'
import CreateRoleModal, { RoleModalData } from '../CreateRoleModal'

// Type Definitions
interface Role {
  id: number
  name: string
  class: string
  accessible: Record<string, string[] | undefined>
  member: string[]
  status: string
  lastModify: string
}

interface FilterConfig {
  key: string
  label: string
  type: 'dropdown' | 'number'
  defaultValue?: string | number
  options?: Array<{ value: string | number; label: string }>
}

interface MenuItem {
  id: string
  title: string
  hasSubmenu: boolean
  submenuItems?: Array<{ title: string }>
}

interface CollapsibleMenuProps {
  menuItems: MenuItem[]
  title?: string
  className?: string
  onItemClick?: (item: MenuItem, subItem: { title: string } | null) => void
  defaultExpanded?: Record<string, boolean>
  singleExpanded?: boolean
}

type FilterValues = {
  name?: string
  memberCount?: number
  accessibleModules?: number
  status?: string
  lastModify?: string
}

const RoleManagement = () => {
  const [filters, setFilters] = useState<FilterValues>({})
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Admin')
  const filterRef = useRef<{ resetFilters: () => void; resetSingleFilter: (key: string) => void }>(
    null
  )
  const [roles, setRoles] = useState<Role[]>(roleData)
  const [selectedRoleIds, setSelectedRoleIds] = useState<Set<number>>(new Set())
  const [editingRole, setEditingRole] = useState<RoleModalData | null>(null)
  const [activeDropdown, setActiveDropdown] = useState<{
    type: 'accessible' | 'members' | 'actions'
    id: number
  } | null>(null)
  // Refs for dropdown containers
  const accessibleDropdownRefs = useRef<Map<number, HTMLDivElement>>(new Map())
  const membersDropdownRefs = useRef<Map<number, HTMLDivElement>>(new Map())
  const actionsDropdownRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  const tabOptions = ['Admin', 'Learner']
  const typeMap: Record<string, Role['class']> = {
    Admin: 'admin',
    Learner: 'learner',
  }

  const filterConfig: FilterConfig[] = [
    {
      key: 'name',
      label: 'Role Name',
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
      key: 'memberCount',
      label: 'Members',
      type: 'number',
      defaultValue: 0,
    },
    {
      key: 'accessibleModules',
      label: 'Accessible Modules',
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
      label: 'Last Modified',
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

  useEffect(() => {
    if (editingRole) {
      console.log('Editing Role:', editingRole)
    }
  }, [editingRole])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      let isOutside = true

      // Check if click is inside any dropdown
      for (const ref of [
        ...accessibleDropdownRefs.current.values(),
        ...membersDropdownRefs.current.values(),
        ...actionsDropdownRefs.current.values(),
      ]) {
        if (ref && ref.contains(target)) {
          isOutside = false
          break
        }
      }

      // Close dropdown if click is outside
      if (isOutside && activeDropdown) {
        setActiveDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [activeDropdown])

  // Filter Handlers
  const applyFilters = (newFilters: FilterValues) => {
    setFilters(newFilters)
  }

  const clearFilters = () => {
    setFilters({})
    filterRef.current?.resetFilters()
  }

  const filteredRoles = roles.filter((role) => {
    const currentType = typeMap[activeTab]
    if (currentType && role.class !== currentType) return false
    if (searchQuery && !role.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    if (filters.name && filters.name !== 'All' && role.name !== filters.name) return false
    if (filters.memberCount && role.member.length !== Number(filters.memberCount)) return false
    if (
      filters.accessibleModules &&
      Object.keys(role.accessible).length !== Number(filters.accessibleModules)
    )
      return false
    if (filters.status && filters.status !== 'All' && role.status !== filters.status) return false

    if (filters.lastModify && filters.lastModify !== 'Today') {
      const currentDate = new Date().setHours(0, 0, 0, 0)
      const roleModifiedDate = new Date(role.lastModify).setHours(0, 0, 0, 0)
      const diffDays = Math.ceil((currentDate - roleModifiedDate) / (1000 * 60 * 60 * 24))

      switch (filters.lastModify) {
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

  // Selection Handlers
  const selectAllRoles = (checked: boolean) => {
    setSelectedRoleIds(checked ? new Set(roles.map((role) => role.id)) : new Set())
  }

  const selectRole = (roleId: number, checked: boolean) => {
    const updatedSelection = new Set(selectedRoleIds)
    if (checked) {
      updatedSelection.add(roleId)
    } else {
      updatedSelection.delete(roleId)
    }
    setSelectedRoleIds(updatedSelection)
  }

  // Role Management Handlers
  const handleRoleSubmit = (formData: RoleModalData) => {
    const newRole: Role = {
      id: editingRole
        ? roles.find((r) => r.name === editingRole.roleName)?.id || roles.length + 1
        : roles.length + 1,
      name: formData.roleName,
      class: formData.class as Role['class'],
      accessible: {
        // Include all permission modules
        ...Object.keys(permissionModuleData).reduce(
          (acc, key) => {
            const perms = Object.entries(formData.permissions[key].permission)
              .filter(([, enabled]) => enabled)
              .map(([permKey]) => permKey)
            acc[key] = perms // Always include, even if empty
            return acc
          },
          {} as Record<string, string[]>
        ),
        // Include all report modules
        ...Object.keys(reportModuleData).reduce(
          (acc, key) => {
            const perms = Object.entries(formData.reports[key].permission)
              .filter(([, enabled]) => enabled)
              .map(([permKey]) => permKey)
            acc[key] = perms // Always include, even if empty
            return acc
          },
          {} as Record<string, string[]>
        ),
      },
      member: formData.member,
      status: formData.status as Role['status'],
      lastModify: new Date().toISOString().split('T')[0],
    }

    setRoles((prev) =>
      editingRole
        ? prev.map((role) => (role.name === editingRole.roleName ? newRole : role))
        : [...prev, newRole]
    )

    setIsModalOpen(false)
    setEditingRole(null)
  }

  const toggleRoleStatus = (roleId: number) => {
    setRoles((prev) =>
      prev.map((role) =>
        role.id === roleId
          ? { ...role, status: role.status === 'Active' ? 'Inactive' : 'Active' }
          : role
      )
    )
  }

  const deleteRole = (roleId: number) => {
    if (confirm('Are you sure you want to delete this role?')) {
      setRoles((prev) => prev.filter((role) => role.id !== roleId))
      setSelectedRoleIds((prev) => {
        const updated = new Set(prev)
        updated.delete(roleId)
        return updated
      })
    }
  }

  const viewRole = (roleId: number) => {
    const role = roles.find((r) => r.id === roleId)
    if (role) {
      alert(
        JSON.stringify(
          {
            Name: role.name,
            Type: role.class,
            AccessibleModules: role.accessible,
            Members: role.member,
            Status: role.status,
            LastModified: role.lastModify,
          },
          null,
          2
        )
      )
    }
  }

  const openModal = (role?: Role) => {
    setEditingRole(
      role
        ? {
            roleName: role.name,
            class: role.class,
            member: role.member,
            description: '',
            status: role.status,
            accessible: role.accessible,
            permissions: permissionModuleKeys.reduce(
              (acc, key) => {
                const accessiblePerms = role.accessible[key] || [] // Safe, as all modules are defined
                const modulePerms = permissionModuleData[key].permission
                const updatedPermission = Object.keys(modulePerms).reduce(
                  (permAcc, permKey) => {
                    permAcc[permKey] = accessiblePerms.includes(permKey)
                    return permAcc
                  },
                  {} as Record<string, boolean>
                )

                const allChecked = Object.keys(updatedPermission).every(
                  (permKey) => updatedPermission[permKey]
                )
                const someChecked = Object.keys(updatedPermission).some(
                  (permKey) => updatedPermission[permKey]
                )
                const moduleState: boolean | '-' = allChecked ? true : someChecked ? '-' : false

                acc[key] = {
                  module: moduleState,
                  permission: updatedPermission,
                }
                return acc
              },
              {} as Record<string, Permission>
            ),
            reports: reportModuleKeys.reduce(
              (acc, key) => {
                const accessiblePerms = role.accessible[key] || [] // Safe, as all modules are defined
                const modulePerms = reportModuleData[key].permission
                const updatedPermission = Object.keys(modulePerms).reduce(
                  (permAcc, permKey) => {
                    permAcc[permKey] = accessiblePerms.includes(permKey)
                    return permAcc
                  },
                  {} as Record<string, boolean>
                )

                const allChecked = Object.keys(updatedPermission).every(
                  (permKey) => updatedPermission[permKey]
                )
                const someChecked = Object.keys(updatedPermission).some(
                  (permKey) => updatedPermission[permKey]
                )
                const moduleState: boolean | '-' = allChecked ? true : someChecked ? '-' : false

                acc[key] = {
                  module: moduleState,
                  permission: updatedPermission,
                }
                return acc
              },
              {} as Record<string, Permission>
            ),
          }
        : null
    )
    setIsModalOpen(true)
  }

  const handleAccessibleChange = (roleId: number, module: string, permission: string) => {
    setRoles((prev) =>
      prev.map((role) => {
        if (role.id !== roleId) return role
        const currentPermissions = role.accessible[module] || []
        let updatedPermissions: string[]
        if (currentPermissions.includes(permission)) {
          updatedPermissions = currentPermissions.filter((p) => p !== permission)
        } else {
          updatedPermissions = [...currentPermissions, permission]
        }
        const updatedAccessible = { ...role.accessible }
        updatedAccessible[module] = updatedPermissions.length > 0 ? updatedPermissions : undefined
        return { ...role, accessible: updatedAccessible }
      })
    )
    setActiveDropdown(null)
  }

  const handleAction = (roleId: number, action: 'view' | 'edit' | 'delete') => {
    switch (action) {
      case 'view':
        viewRole(roleId)
        break
      case 'edit': {
        const role = roles.find((r) => r.id === roleId)
        if (role) openModal(role)
        break
      }
      case 'delete':
        deleteRole(roleId)
        break
    }
    setActiveDropdown(null)
  }

  // Component: Collapsible Menu
  const CollapsibleMenu: React.FC<CollapsibleMenuProps> = ({
    menuItems,
    title = 'Module',
    className = '',
    onItemClick = () => {},
    defaultExpanded = {},
    singleExpanded = false,
  }) => {
    const [expanded, setExpanded] = useState(defaultExpanded)

    const toggleSection = (section: string) => {
      setExpanded((prev) => ({
        ...(singleExpanded ? {} : prev),
        [section]: !prev[section],
      }))
    }

    return (
      <div className={`w-80 bg-white rounded-lg shadow-lg border border-gray-200 ${className}`}>
        <div className="sticky top-0 px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {menuItems.map((item) => (
            <div key={item.id} className="bg-white">
              <button
                onClick={() => (item.hasSubmenu ? toggleSection(item.id) : onItemClick(item, null))}
                className="w-full px-6 py-3 text-sm text-left flex items-center justify-between hover:bg-gray-50"
              >
                <span className="text-gray-700">{item.title}</span>
                {item.hasSubmenu && (
                  <svg
                    className={`w-3 h-3 text-gray-400 transition-transform ${
                      expanded[item.id] ? 'rotate-180' : ''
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
              {item.hasSubmenu && expanded[item.id] && (
                <div className="bg-gray-100">
                  {item.submenuItems?.length ? (
                    item.submenuItems.map((subItem, index) => (
                      <button
                        key={index}
                        onClick={() => onItemClick(item, subItem)}
                        className="w-full text-left text-sm px-12 py-3 text-gray-600 hover:bg-gray-100"
                      >
                        {subItem.title}
                      </button>
                    ))
                  ) : (
                    <div className="px-12 py-3 text-gray-400 text-sm">No permissions available</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  const isAllSelected = selectedRoleIds.size === roles.length && roles.length > 0
  const isIndeterminate = selectedRoleIds.size > 0 && selectedRoleIds.size < roles.length

  return (
    <div className="w-full h-screen flex flex-col gap-3 text-gray-500 px-10">
      <div className="sticky top-0 z-10 pt-5">
        <h2 className="text-3xl text-black font-bold my-3">Role Management</h2>
        <div className="flex flex-col">
          <div className="flex flex-row w-full items-center gap-10">
            <div className="flex flex-row gap-2 flex-1">
              <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2 bg-white flex-1">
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
                <span className="h-6 border-l mx-2 border-gray-400" />
                <input
                  type="text"
                  id="search-roles"
                  placeholder="Search roles..."
                  className="outline-none flex-1 bg-transparent placeholder:text-gray-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <FilterComponent
                ref={filterRef}
                title="Filter Roles"
                filterConfig={filterConfig}
                onApplyFilter={applyFilters}
                activeFilters={filters}
                onClearAll={clearFilters}
                buttonText={
                  Object.keys(filters).length > 0
                    ? `Filter (${Object.keys(filters).length})`
                    : 'Add Filter'
                }
                buttonIcon={icon.filterPlus}
                buttonClassName={
                  Object.keys(filters).length > 0 ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                }
              />
            </div>
            <button
              className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-md text-white hover:bg-white hover:text-blue-600 hover:shadow-md"
              onClick={() => openModal()}
            >
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 4v16m8-8H4" />
              </svg>
              Add Role
            </button>
          </div>
          {Object.keys(filters).length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-sm text-gray-600 font-medium">Active Filters:</span>
              {(
                Object.entries(filters) as Array<[keyof FilterValues, string | number | undefined]>
              ).map(([key, value]) => {
                if (!value || value === 'All' || value === 0 || value === '') return null

                return (
                  <div
                    key={key}
                    className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    <span>
                      {filterConfig.find((f) => f.key === key)?.label}: {String(value)}
                    </span>
                    <button
                      onClick={() => {
                        const newFilters = { ...filters }
                        delete newFilters[key]
                        setFilters(newFilters)
                        filterRef.current?.resetSingleFilter(key)
                      }}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <icon.closeSign />
                    </button>
                  </div>
                )
              })}
              <button
                onClick={clearFilters}
                className="text-red-600 hover:text-red-800 text-sm font-medium ml-2"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-row gap-3 bg-gray-200 p-1.5 items-center w-fit rounded-md mt-3 text-sm">
        {tabOptions.map((tab) => (
          <span
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1 cursor-pointer rounded-md ${
              activeTab === tab ? 'bg-white text-black' : 'hover:bg-white'
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4 bg-white rounded-lg mb-4">
        <table className="min-w-full text-left border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-gray-500 text-sm">
              <th className="py-3 px-2 text-center">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = isIndeterminate
                  }}
                  onChange={(e) => selectAllRoles(e.target.checked)}
                />
              </th>
              <th className="px-2 py-3">ID</th>
              <th className="px-2 py-3">Role Name</th>
              <th className="px-2 py-3 text-center">Accessible</th>
              <th className="px-2 py-3 text-center">Members</th>
              <th className="px-2 py-3 text-center">Status</th>
              <th className="px-2 py-3 text-center">Last Modified</th>
              <th className="px-2 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRoles.map((role) => {
              // Generate menuItems from role.accessible
              const menuItems: MenuItem[] = Object.entries(role.accessible)
                .filter(([, permissions]) => Array.isArray(permissions) && permissions.length > 0)
                .map(([module, permissions]) => ({
                  id: module,
                  title: module
                    .split('_')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' '),
                  hasSubmenu: true,
                  submenuItems: permissions!.map((perm) => ({
                    title: perm.charAt(0).toUpperCase() + perm.slice(1),
                  })),
                }))

              return (
                <tr key={role.id} className="border-t border-gray-200">
                  <td className="py-3 px-2 text-center">
                    <input
                      type="checkbox"
                      checked={selectedRoleIds.has(role.id)}
                      onChange={(e) => selectRole(role.id, e.target.checked)}
                    />
                  </td>
                  <td className="px-2 py-3">{role.id}</td>
                  <td className="px-2 py-3">{role.name}</td>
                  <td className="px-2 py-3 text-center">
                    <div className="relative group inline-block">
                      <button
                        className="flex items-center justify-between rounded px-2 py-1 bg-white text-sm gap-3 mx-auto"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown?.id === role.id && activeDropdown.type === 'accessible'
                              ? null
                              : { type: 'accessible', id: role.id }
                          )
                        }
                      >
                        <span>
                          {
                            Object.entries(role.accessible).filter(
                              ([value]) => Array.isArray(value) && value.length > 0
                            ).length
                          }
                        </span>
                        {Object.entries(role.accessible).some(
                          ([value]) => Array.isArray(value) && value.length > 0
                        ) && <icon.chevronDown />}
                      </button>
                      {activeDropdown?.type === 'accessible' && activeDropdown.id === role.id && (
                        <div
                          ref={(el) => {
                            if (el) accessibleDropdownRefs.current.set(role.id, el)
                            else accessibleDropdownRefs.current.delete(role.id)
                          }}
                          className="absolute left-1/2 -translate-x-1/2 mt-1 z-10"
                        >
                          <CollapsibleMenu
                            className="w-80 max-h-96 overflow-y-auto"
                            title="Access Permissions"
                            singleExpanded={true}
                            menuItems={
                              menuItems.length > 0
                                ? menuItems
                                : [
                                    {
                                      id: 'no-access',
                                      title: 'No Modules',
                                      hasSubmenu: false,
                                    },
                                  ]
                            }
                            onItemClick={(item, subItem) => {
                              if (subItem) {
                                handleAccessibleChange(
                                  role.id,
                                  item.id,
                                  subItem.title.toLowerCase()
                                )
                              }
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center">
                    <div className="relative group inline-block">
                      <button
                        className="flex items-center justify-between rounded px-2 py-1 bg-white text-sm gap-3 mx-auto"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown?.id === role.id && activeDropdown.type === 'members'
                              ? null
                              : { type: 'members', id: role.id }
                          )
                        }
                      >
                        <span>{role.member.length}</span>
                        {role.member.length > 0 && <icon.chevronDown />}
                      </button>
                      {activeDropdown?.type === 'members' && activeDropdown.id === role.id && (
                        <div
                          ref={(el) => {
                            if (el) membersDropdownRefs.current.set(role.id, el)
                            else membersDropdownRefs.current.delete(role.id)
                          }}
                          className="absolute left-1/2 -translate-x-1/2 mt-1 w-60 bg-white rounded-lg shadow-sm border border-gray-200 z-10"
                        >
                          <ul className="h-48 py-2 overflow-y-auto text-gray-700">
                            {role.member.map((member, index) => (
                              <li key={index}>
                                <a
                                  href="#"
                                  className="flex items-center px-4 py-2 hover:bg-gray-100"
                                >
                                  <svg
                                    className="w-6 h-6 me-2 text-gray-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                                  </svg>
                                  {member}
                                </a>
                              </li>
                            ))}
                          </ul>
                          <a
                            href="#"
                            className="flex items-center p-3 text-sm font-medium text-blue-600 border-t border-gray-200 rounded-b-lg bg-gray-50 hover:bg-gray-100"
                          >
                            <svg className="w-4 h-4 me-2" fill="currentColor" viewBox="0 0 20 18">
                              <path d="M6.5 9a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM8 10H5a5.006 5.006 0 0 0-5 5v2a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2a5.006 5.006 0 0 0-5-5Zm11-3h-2V5a1 1 0 0 0-2 0v2h-2a1 1 0 1 0 0 2h2v2a1 1 0 0 0 2 0V9h2a1 1 0 1 0 0-2Z" />
                            </svg>
                            Add new user
                          </a>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={role.status === 'Active'}
                        onChange={() => toggleRoleStatus(role.id)}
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
                        onClick={() => toggleRoleStatus(role.id)}
                      ></div>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center">{role.lastModify}</td>
                  <td className="px-2 py-3 text-center">
                    <div className="relative group inline-block">
                      <button
                        className="flex items-center rounded px-2 py-1 bg-white text-gray-500"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown?.id === role.id && activeDropdown.type === 'actions'
                              ? null
                              : { type: 'actions', id: role.id }
                          )
                        }
                      >
                        <icon.actionIcon />
                      </button>
                      {activeDropdown?.type === 'actions' && activeDropdown.id === role.id && (
                        <div
                          ref={(el) => {
                            if (el) actionsDropdownRefs.current.set(role.id, el)
                            else membersDropdownRefs.current.delete(role.id)
                          }}
                          className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10"
                        >
                          <button
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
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
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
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
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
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
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 text-sm">
          <div>
            Showing{' '}
            <span className="font-medium">
              {filteredRoles.length > 0 ? 1 : 0}-{filteredRoles.length}
            </span>{' '}
            of <span className="font-medium">{roles.length}</span> Roles
            {Object.keys(filters).length > 0 && (
              <span className="text-blue-600 ml-2">({filteredRoles.length} filtered)</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded border bg-blue-800 text-white" disabled>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button className="px-3 py-1 rounded border bg-blue-800 text-white font-medium">
              1
            </button>
            <button className="px-3 py-1 text-gray-600 font-medium hover:bg-blue-600 hover:text-white">
              2
            </button>
            <button className="p-2 rounded border bg-blue-800 text-white">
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
      <CreateRoleModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingRole(null)
        }}
        onSubmit={handleRoleSubmit}
        editData={editingRole}
      />
    </div>
  )
}

export default RoleManagement
