import { icon } from '@/components/Icon'
import {
  permissionModuleData,
  permissionModuleKeys,
  reportModuleData,
  reportModuleKeys,
  userData,
} from '@/data/SampleData'
import { useEffect, useState } from 'react'
import { CustomDropdown } from '../CustomDropdown'
import InputField from '../InputField'

type SubPermission = {
  [key: string]: boolean
}

type Permission = {
  module: boolean | '-'
  permission: SubPermission
}

export type RoleModalData = {
  roleName: string
  class: string
  member: string[]
  description: string
  status: string
  permissions: Record<string, Permission>
  reports: Record<string, Permission>
  accessible?: Record<string, string[] | undefined>
}

type ModuleConfig = {
  label: string
  subPermission: Array<{ key: string; label: string }>
}

type Props = {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: RoleModalData) => void
  editData?: RoleModalData | null
}

type PermissionModuleKey = (typeof permissionModuleKeys)[number]
type ReportModuleKey = (typeof reportModuleKeys)[number]

export default function CreateRoleModal({ isOpen, onClose, onSubmit, editData = null }: Props) {
  const [formData, setFormData] = useState<RoleModalData>(
    editData || {
      roleName: '',
      member: [],
      class: '',
      description: '',
      status: '',
      permissions: permissionModuleData,
      reports: reportModuleData,
      accessible: {
        ...permissionModuleKeys.reduce((acc, key) => {
          acc[key] = []
          return acc
        }, {} as Record<string, string[]>),
        ...reportModuleKeys.reduce((acc, key) => {
          acc[key] = []
          return acc
        }, {} as Record<string, string[]>),
      },
    }
  )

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
        { key: 'create', label: 'Create' },
        { key: 'edit', label: 'Edit' },
        { key: 'delete', label: 'Delete' },
        { key: 'view', label: 'View' },
        { key: 'reset_password', label: 'Reset Password' },
        { key: 'assign_role', label: 'Assign Role' },
      ],
    },
    documentManagement: {
      label: 'Document Management',
      subPermission: [
        { key: 'upload', label: 'Upload' },
        { key: 'download', label: 'Download' },
        { key: 'delete', label: 'Delete' },
        { key: 'share', label: 'Share' },
        { key: 'view', label: 'View' },
        { key: 'edit', label: 'Edit' },
      ],
    },
    taskManagement: {
      label: 'Task Management',
      subPermission: [
        { key: 'create', label: 'Create' },
        { key: 'assign', label: 'Assign' },
        { key: 'complete', label: 'Complete' },
        { key: 'delete', label: 'Delete' },
        { key: 'view', label: 'View' },
        { key: 'edit', label: 'Edit' },
      ],
    },
    learningPathManagement: {
      label: 'Learning Path Management',
      subPermission: [
        { key: 'create', label: 'Create' },
        { key: 'assign', label: 'Assign' },
        { key: 'complete', label: 'Complete' },
        { key: 'delete', label: 'Delete' },
        { key: 'view', label: 'View' },
        { key: 'edit', label: 'Edit' },
      ],
    },
    testSkillManagement: {
      label: 'Test Skill Management',
      subPermission: [
        { key: 'create', label: 'Create' },
        { key: 'assign', label: 'Assign' },
        { key: 'complete', label: 'Complete' },
        { key: 'delete', label: 'Delete' },
        { key: 'view', label: 'View' },
        { key: 'edit', label: 'Edit' },
      ],
    },
    contentManagement: {
      label: 'Content Management',
      subPermission: [
        { key: 'create', label: 'Create' },
        { key: 'assign', label: 'Assign' },
        { key: 'complete', label: 'Complete' },
        { key: 'delete', label: 'Delete' },
        { key: 'view', label: 'View' },
        { key: 'edit', label: 'Edit' },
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

  useEffect(() => {
    if (editData) {
      setFormData(editData)
    } else {
      setFormData({
        roleName: '',
        member: [],
        class: '',
        description: '',
        status: '',
        permissions: permissionModuleData,
        reports: reportModuleData,
        accessible: {
          ...permissionModuleKeys.reduce((acc, key) => {
            acc[key] = []
            return acc
          }, {} as Record<string, string[]>),
          ...reportModuleKeys.reduce((acc, key) => {
            acc[key] = []
            return acc
          }, {} as Record<string, string[]>),
        },
      })
    }
  }, [editData])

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
      const keys = section === 'permissions' ? permissionModuleKeys : reportModuleKeys
      keys.forEach((moduleKey) => {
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

  const handleModuleSelect = <S extends 'permissions' | 'reports'>(
    moduleKey: string,
    checked: boolean,
    section: S
  ) => {
    setFormData((prev) => {
      const moduleData = section === 'permissions' ? permissionModuleData : reportModuleData
      const currentModule = prev[section][moduleKey as keyof typeof moduleData]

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

  const handlePermissionSelect = <S extends 'permissions' | 'reports'>(
    moduleKey: string,
    subKey: string,
    section: S
  ) => {
    setFormData((prev) => {
      const moduleData = section === 'permissions' ? permissionModuleData : reportModuleData
      const currentModule = (prev[section] as Record<string, Permission>)[moduleKey] || {
        module: false,
        permission: (() => {
          // Help TS narrow the type of moduleData
          if (section === 'permissions') {
            return (
              (moduleData as typeof permissionModuleData)[
                moduleKey as keyof typeof permissionModuleData
              ]?.permission || {}
            )
          } else {
            return (
              (moduleData as typeof reportModuleData)[moduleKey as keyof typeof reportModuleData]
                ?.permission || {}
            )
          }
        })(),
      }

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

  const clearForm = () => {
    setFormData({
      roleName: '',
      member: [],
      class: '',
      description: '',
      status: '',
      permissions: permissionModuleData,
      reports: reportModuleData,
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
    clearForm()
    onClose()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData) // Pass whether we're editing
    onClose()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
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
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
      onClick={handleCancel}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto scrollbarHidden"
        onClick={(e) => e.stopPropagation()} // Add this line
      >
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {editData ? 'Edit Role' : 'Create New Role'}
          </h2>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            onSubmit(formData)
            onClose()
          }}
          className="p-6 space-y-4"
        >
          <div className="flex gap-6 justify-center items-center">
            <div className="flex-1">
              <InputField
                label="Role Name"
                name="roleName"
                type="text"
                value={formData.roleName}
                onChange={handleInputChange}
                placeholder="Enter a unique name for this role"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CustomDropdown
              label="Class"
              options={['Admin', 'Leaner']}
              selectedValue={formData.class}
              onChange={(value) => setFormData((prev) => ({ ...prev, class: value }))}
            />
            <CustomDropdown
              label="Status"
              options={['Active', 'Inactive']}
              selectedValue={formData.status}
              onChange={(value) => setFormData((prev) => ({ ...prev, status: value }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Member (Optional)
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`w-full shadow-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between ${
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
                    <span className="text-gray-400">Choose user</span>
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
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter role description"
              rows={4}
              className="w-full px-3 py-2 shadow-sm border text-black placeholder:text-gray-400 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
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
              {permissionModuleKeys.map((moduleKey) => (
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
                      {permissionConfig[moduleKey].label}
                    </button>
                    <div className="relative">
                      <input
                        type="checkbox"
                        id={`module-checkbox-${moduleKey}`}
                        checked={
                          formData.permissions[moduleKey].module === true ||
                          formData.permissions[moduleKey].module === '-'
                        }
                        ref={(el) => {
                          if (el) {
                            el.indeterminate = formData.permissions[moduleKey].module === '-'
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
                      {permissionConfig[moduleKey].subPermission.map(({ key, label }) => (
                        <label
                          key={key}
                          htmlFor={`permission-${moduleKey}-${key}`}
                          className="flex items-center cursor-pointer p-2 rounded hover:bg-gray-100 transition-colors"
                        >
                          <input
                            type="checkbox"
                            id={`permission-${moduleKey}-${key}`}
                            checked={formData.permissions[moduleKey].permission[key] || false}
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
              {reportModuleKeys.map((moduleKey) => (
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
                      {reportConfig[moduleKey].label}
                    </button>
                    <div className="relative">
                      <input
                        type="checkbox"
                        id={`report-checkbox-${moduleKey}`}
                        checked={
                          formData.reports[moduleKey].module === true ||
                          formData.reports[moduleKey].module === '-'
                        }
                        ref={(el) => {
                          if (el) {
                            el.indeterminate = formData.reports[moduleKey].module === '-'
                          }
                        }}
                        onChange={(e) => handleModuleSelect(moduleKey, e.target.checked, 'reports')}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  {expandedModules[moduleKey] && (
                    <div className="pl-10 pb-3">
                      {reportConfig[moduleKey].subPermission.map(({ key, label }) => (
                        <label
                          key={key}
                          htmlFor={`report-${moduleKey}-${key}`}
                          className="flex items-center cursor-pointer p-2 rounded hover:bg-gray-100 transition-colors"
                        >
                          <input
                            type="checkbox"
                            id={`report-${moduleKey}-${key}`}
                            checked={formData.reports[moduleKey].permission[key] || false}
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
          {/* Action Button */}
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
