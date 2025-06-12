import { icon } from '@/components/Icon'
import { permissionModuleData, reportModuleData, userData } from '@/data/SampleData'
import { useState } from 'react'

type SubPermission = {
  [key: string]: boolean
}

type Permission = {
  module: boolean | '-'
  permission: SubPermission
}

type FormData = {
  roleName: string
  member: string[]
  description: string
  status: boolean
  permissions: Record<string, Permission>
  reports: Record<string, Permission>
}

export type RoleModalData = {
  roleName: string
  member: string[]
  description: string
  status: boolean
  permissions: Record<string, Permission>
  reports: Record<string, Permission>
}

type ModuleConfig = {
  label: string
  subPermission: Array<{ key: string; label: string }>
}

type Props = {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: RoleModalData) => void
}

export default function CreateRoleModal({ isOpen, onClose, onSubmit }: Props) {
  const [formData, setFormData] = useState<RoleModalData>({
    roleName: '',
    member: [],
    description: '',
    status: false,
    permissions: permissionModuleData,
    reports: reportModuleData,
  })

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    userManagement: false,
    documentManagement: false,
    taskManagement: false,
    learningPathManagement: false,
    testSkillManagement: false,
    contentManagement: false,
    userReport: false,
    taskReport: false,
    systemReport: false,
    contentReport: false,
  })

  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const permissionConfig: Record<string, ModuleConfig> = {
    userManagement: {
      label: 'User Management',
      subPermission: [
        { key: 'createUser', label: 'Create User' },
        { key: 'editUser', label: 'Edit User' },
        { key: 'deleteUser', label: 'Delete User' },
        { key: 'viewUsers', label: 'View User' },
        { key: 'resetPassword', label: 'Reset Password' },
        { key: 'assignRoles', label: 'Assign Roles' },
      ],
    },
    documentManagement: {
      label: 'Document Management',
      subPermission: [
        { key: 'upload', label: 'Upload Documents' },
        { key: 'download', label: 'Download Documents' },
        { key: 'delete', label: 'Delete Documents' },
        { key: 'share', label: 'Share Documents' },
        { key: 'view', label: 'View Documents' },
        { key: 'edit', label: 'Edit Documents' },
      ],
    },
    taskManagement: {
      label: 'Task Management',
      subPermission: [
        { key: 'create', label: 'Create Task' },
        { key: 'assign', label: 'Assign Task' },
        { key: 'complete', label: 'Complete Task' },
        { key: 'delete', label: 'Delete Task' },
        { key: 'viewAll', label: 'View All Tasks' },
        { key: 'edit', label: 'Edit Task' },
      ],
    },
    learningPathManagement: {
      label: 'Learning Path Management',
      subPermission: [
        { key: 'create', label: 'Create Learning Path' },
        { key: 'assign', label: 'Assign Learning Path' },
        { key: 'complete', label: 'Complete Learning Path' },
        { key: 'delete', label: 'Delete Learning Path' },
        { key: 'viewAll', label: 'View All Learning Paths' },
        { key: 'edit', label: 'Edit Learning Path' },
      ],
    },
    testSkillManagement: {
      label: 'Test Skill Management',
      subPermission: [
        { key: 'create', label: 'Create Test' },
        { key: 'assign', label: 'Assign Test' },
        { key: 'complete', label: 'Complete Test' },
        { key: 'delete', label: 'Delete Test' },
        { key: 'viewAll', label: 'View All Tests' },
        { key: 'edit', label: 'Edit Test' },
      ],
    },
    contentManagement: {
      label: 'Content Management',
      subPermission: [
        { key: 'create', label: 'Create Content' },
        { key: 'assign', label: 'Assign Content' },
        { key: 'complete', label: 'Complete Content' },
        { key: 'delete', label: 'Delete Content' },
        { key: 'viewAll', label: 'View All Content' },
        { key: 'edit', label: 'Edit Content' },
      ],
    },
  }

  const reportConfig: Record<string, ModuleConfig> = {
    userReport: {
      label: 'User Report',
      subPermission: [
        { key: 'createReport', label: 'Create Report' },
        { key: 'viewReport', label: 'View Report' },
        { key: 'editReport', label: 'Edit Report' },
        { key: 'deleteReport', label: 'Delete Report' },
      ],
    },
    taskReport: {
      label: 'Task Report',
      subPermission: [
        { key: 'createReport', label: 'Create Report' },
        { key: 'viewReport', label: 'View Report' },
        { key: 'editReport', label: 'Edit Report' },
        { key: 'deleteReport', label: 'Delete Report' },
      ],
    },
    systemReport: {
      label: 'System Report',
      subPermission: [
        { key: 'createReport', label: 'Create Report' },
        { key: 'viewReport', label: 'View Report' },
        { key: 'editReport', label: 'Edit Report' },
        { key: 'deleteReport', label: 'Delete Report' },
      ],
    },
    contentReport: {
      label: 'Content Report',
      subPermission: [
        { key: 'createReport', label: 'Create Report' },
        { key: 'viewReport', label: 'View Report' },
        { key: 'editReport', label: 'Edit Report' },
        { key: 'deleteReport', label: 'Delete Report' },
      ],
    },
  }

  const toggleModule = (moduleKey: string) => {
    setExpandedModules((prev) => {
      // If opening a new one, close others
      const newState = Object.keys(prev).reduce((acc, key) => {
        acc[key] = key === moduleKey ? !prev[key] : false
        return acc
      }, {} as Record<string, boolean>)

      // Only scroll if we're expanding
      if (!prev[moduleKey]) {
        setTimeout(() => {
          const element = document.getElementById(`module-${moduleKey}`)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
          }
        }, 0)
      }

      return newState
    })
  }

  const handleSelectAll = (checked: boolean, section: 'permissions' | 'reports') => {
    setFormData((prev) => {
      const updatedSection = { ...prev[section] }
      Object.keys(updatedSection).forEach((moduleKey) => {
        const module = updatedSection[moduleKey]
        updatedSection[moduleKey] = {
          ...module,
          module: checked,
          permission: Object.keys(module.permission).reduce((acc, key) => {
            acc[key] = checked
            return acc
          }, {} as Record<string, boolean>),
        }
      })
      return {
        ...prev,
        [section]: updatedSection,
      }
    })
  }

  const handleModuleSelect = (
    moduleKey: string,
    checked: boolean,
    section: 'permissions' | 'reports'
  ) => {
    setFormData((prev) => {
      const currentModule = prev[section][moduleKey]
      const updatedPermission = Object.keys(currentModule.permission).reduce((acc, key) => {
        acc[key] = checked
        return acc
      }, {} as Record<string, boolean>)

      return {
        ...prev,
        [section]: {
          ...prev[section],
          [moduleKey]: {
            ...currentModule,
            module: checked,
            permission: updatedPermission,
          },
        },
      }
    })
  }

  const handlePermissionSelect = (
    moduleKey: string,
    subKey: string,
    section: 'permissions' | 'reports'
  ) => {
    setFormData((prev) => {
      const currentModule = prev[section][moduleKey]
      const updatedPermission = {
        ...currentModule.permission,
        [subKey]: !currentModule.permission[subKey],
      }

      const keys = Object.keys(updatedPermission)
      const allChecked = keys.every((key) => updatedPermission[key])
      const someChecked = keys.some((key) => updatedPermission[key])

      const newModuleState: boolean | '-' = allChecked ? true : someChecked ? '-' : false

      return {
        ...prev,
        [section]: {
          ...prev[section],
          [moduleKey]: {
            ...currentModule,
            module: newModuleState,
            permission: updatedPermission,
          },
        },
      }
    })
  }

  const handleCancel = () => {
    setExpandedModules({
      userManagement: false,
      documentManagement: false,
      taskManagement: false,
      learningPathManagement: false,
      testSkillManagement: false,
      contentManagement: false,
      userReport: false,
      taskReport: false,
      systemReport: false,
      contentReport: false,
    })
    onClose()
  }

  // Filter users based on search term
  const filteredUsers = userData.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Handle user selection
  const handleUserSelect = (userName: string) => {
    setFormData((prev) => {
      const currentMembers = [...prev.member]
      const index = currentMembers.indexOf(userName)
      if (index === -1) {
        currentMembers.push(userName)
      } else {
        currentMembers.splice(index, 1)
      }
      return {
        ...prev,
        member: currentMembers,
      }
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 modalBackgroundColor bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Create New Role</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <icon.closeSign size={24} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            onSubmit(formData)
            onClose()
          }}
          className="p-6 space-y-6"
        >
          <div className="flex gap-6 justify-center items-center">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Role Name</label>
              <input
                type="text"
                value={formData.roleName}
                placeholder="Enter a unique name for this role"
                className="w-full px-3 py-2 border text-[#9CA3AF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors ${
                    formData.status
                      ? 'bg-[#DCFCE7] border-[#15803D]'
                      : 'bg-[#FEE2E2] border-[#B91C1C]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full transition-transform ${
                      formData.status ? 'translate-x-6 bg-[#15803D]' : 'translate-x-1 bg-[#B91C1C]'
                    }`}
                  />
                </button>
                <span className="text-sm text-gray-600">
                  {formData.status ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Member (Optional)
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between ${
                  dropdownOpen ? 'ring-blue-500 ring-2 border-transparent' : ''
                }`}
              >
                <div className="flex flex-wrap gap-1">
                  {formData.member.length > 0 ? (
                    formData.member.map((name, index) => (
                      <span
                        key={index}
                        className="text-sm font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded-full"
                      >
                        {name}
                      </span>
                    ))
                  ) : (
                    <span className="text-[#c4c8cf]">Choose user</span>
                  )}
                </div>

                <icon.chevronDown size={20} className="text-gray-400" />
              </button>

              {dropdownOpen && (
                <div className="w-full h-fit flex flex-col shadow-lg rounded-lg border border-gray-400 p-2 bg-white">
                  <div className="flex flex-col sticky top-0 gap-2">
                    <div className="flex flex-row items-center gap-2 flex-nowrap">
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />

                      {/* Clear Button */}
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, member: [] }))}
                        className="text-xs text-red-600 hover:text-red-800 inline-flex items-center px-2 py-1"
                      >
                        Clear All
                      </button>
                    </div>

                    <div>
                      {formData.member.length !== 0 && (
                        <span
                          className={`inline-block px-2 py-1 text-sm font-medium rounded-md ${
                            formData.member.length > 0
                              ? 'text-blue-700 bg-blue-100'
                              : 'text-[#c4c8cf]'
                          }`}
                        >
                          {formData.member.length > 0
                            ? `${formData.member.length} selected`
                            : 'Choose user'}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="max-h-40 overflow-y-auto custom-scrollbar">
                    {filteredUsers.length === 0 ? (
                      <div className="px-3 py-2 text-sm text-gray-500">No matching users</div>
                    ) : (
                      filteredUsers.map((user) => (
                        <label
                          key={user.id}
                          className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={formData.member.includes(user.name)}
                            onChange={() => handleUserSelect(user.name)}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mr-2"
                          />
                          <span>{user.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              placeholder="Enter role description"
              rows={4}
              className="w-full px-3 py-2 border text-[#9CA3AF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Permissions Section */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Permissions</h3>
            <div className="border border-gray-200 rounded-md">
              <div className="flex items-center justify-between px-4 py-3 bg-gray-50 font-medium text-gray-700 border-b">
                <span>Module</span>
                <div className="gap-5 items-center justify-center flex flex-row">
                  <span>Allow Access</span>
                  <input
                    type="checkbox"
                    onChange={(e) => handleSelectAll(e.target.checked, 'permissions')}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                </div>
              </div>
              {Object.entries(permissionConfig).map(([moduleKey, moduleData]) => (
                <div
                  key={moduleKey}
                  id={`module-${moduleKey}`}
                  className="border-b border-gray-200"
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleModule(moduleKey)}
                      className="flex items-center gap-2 text-gray-700 hover:text-gray-900 hover:underline hover:decoration-blue-600 w-full"
                    >
                      <icon.chevronDown
                        size={16}
                        className={`transform transition-transform ${
                          expandedModules[moduleKey] ? 'rotate-0' : '-rotate-90'
                        }`}
                      />
                      {moduleData.label}
                    </button>
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={formData.permissions[moduleKey]?.module === true}
                        ref={(el) => {
                          if (el && formData.permissions[moduleKey]) {
                            el.indeterminate =
                              formData.permissions[moduleKey].module !== true &&
                              formData.permissions[moduleKey].module !== false
                          }
                        }}
                        onChange={(e) =>
                          handleModuleSelect(moduleKey, e.target.checked, 'permissions')
                        }
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  {expandedModules[moduleKey] && (
                    <div className="pl-10 pb-3">
                      {moduleData.subPermission.map(({ key, label }) => (
                        <label
                          key={key}
                          htmlFor={`permission-${moduleKey}-${key}`}
                          className="flex items-center cursor-pointer p-2 rounded hover:bg-gray-100 transition-colors"
                        >
                          <input
                            type="checkbox"
                            id={`permission-${moduleKey}-${key}`}
                            checked={formData.permissions[moduleKey].permission[key]}
                            onChange={() => handlePermissionSelect(moduleKey, key, 'permissions')}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mr-3"
                          />
                          <span className="text-md hover:underline hover:decoration-blue-600 text-gray-600">
                            {label}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Reports Section */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Reports</h3>
            <div className="border border-gray-200 rounded-md">
              <div className="flex items-center justify-between px-4 py-3 bg-gray-50 font-medium text-gray-700 border-b">
                <span>Module</span>
                <div className="gap-5 items-center justify-center flex flex-row">
                  <span>Allow Access</span>
                  <input
                    type="checkbox"
                    onChange={(e) => handleSelectAll(e.target.checked, 'reports')}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                </div>
              </div>
              {Object.entries(reportConfig).map(([moduleKey, moduleData]) => (
                <div
                  key={moduleKey}
                  id={`module-${moduleKey}`}
                  className="border-b border-gray-200"
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleModule(moduleKey)}
                      className="flex items-center gap-2 text-gray-700 hover:text-gray-900 hover:underline hover:decoration-blue-600 w-full"
                    >
                      <icon.chevronDown
                        size={16}
                        className={`transform transition-transform ${
                          expandedModules[moduleKey] ? 'rotate-0' : '-rotate-90'
                        }`}
                      />
                      {moduleData.label}
                    </button>
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={formData.reports[moduleKey]?.module === true}
                        ref={(el) => {
                          if (el && formData.reports[moduleKey]) {
                            el.indeterminate =
                              formData.reports[moduleKey].module !== true &&
                              formData.reports[moduleKey].module !== false
                          }
                        }}
                        onChange={(e) => handleModuleSelect(moduleKey, e.target.checked, 'reports')}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  {expandedModules[moduleKey] && (
                    <div className="pl-10 pb-3">
                      {moduleData.subPermission.map(({ key, label }) => (
                        <label
                          key={key}
                          htmlFor={`report-${moduleKey}-${key}`}
                          className="flex items-center cursor-pointer p-2 rounded hover:bg-gray-100 transition-colors"
                        >
                          <input
                            type="checkbox"
                            id={`report-${moduleKey}-${key}`}
                            checked={formData.reports[moduleKey].permission[key]}
                            onChange={() => handlePermissionSelect(moduleKey, key, 'reports')}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mr-3"
                          />
                          <span className="text-md hover:underline hover:decoration-blue-600 text-gray-600">
                            {label}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
            >
              Create Role
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
