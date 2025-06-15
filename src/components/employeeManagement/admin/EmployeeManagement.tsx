import FilterComponent from '@/components/Filter'
import { icon } from '@/components/Icon'
import { employeeData } from '@/data/SampleData'
import { useRef, useState } from 'react'
import CreateEmployeeForm from '../CreateEmployeeModal'
import CreateEmployeeModal from '../CreateEmployeeModal'

type Employee = {
  id: number
  name: string
  gmail: string
  phone: string
  role: string
  position: string
  start_date: string
  bank_account: string
  status: string
  img: string
  last_modify: string
}

type FilterConfig = {
  key: string
  label: string
  type: 'dropdown' | 'number'
  defaultValue?: string | number
  options?: Array<{ value: string | number; label: string }>
}

const AdminEmployeeManagement = () => {
  const [activeFilters, setActiveFilters] = useState<Record<string, unknown>>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const filterRef = useRef<{ resetFilters: () => void; resetSingleFilter: (key: string) => void }>(
    null
  )

  const [employees, setEmployee] = useState<Employee[]>(employeeData)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const filterConfig: FilterConfig[] = [
    {
      key: 'role',
      label: 'Role',
      type: 'dropdown',
      defaultValue: 'All',
      options: [{ value: 'All', label: 'All' }],
    },
    {
      key: 'status',
      label: 'Status',
      type: 'dropdown',
      defaultValue: 'All',
      options: [
        { value: 'All', label: 'All' },
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' },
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
  const [selectedEmployees] = useState<Set<number>>(new Set())

  const filteredEmployees = employees.filter((employee) => {
    // Search by name
    if (searchTerm && !employee.name.toLowerCase().includes(searchTerm.toLowerCase())) return false

    // Category filter
    if (activeFilters.category && activeFilters.category !== 'All') {
      if (employee.role.toLowerCase() !== String(activeFilters.category).toLowerCase()) return false
    }

    // Status filter
    if (activeFilters.status && activeFilters.status !== 'All') {
      const isActive = activeFilters.status === 'Active'
      if (
        (isActive && employee.status !== 'active') ||
        (!isActive && employee.status !== 'inactive')
      )
        return false
    }

    // Last Modify filter
    if (activeFilters.lastModify && activeFilters.lastModify !== 'Today') {
      const currentDate = new Date()
      currentDate.setHours(0, 0, 0, 0)
      const employeeDate = new Date(employee.last_modify)
      employeeDate.setHours(0, 0, 0, 0)
      const diffTime = currentDate.getTime() - employeeDate.getTime()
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

  const toggleStatus = (employeeId: number) => {
    setEmployee((prevEmployees) =>
      prevEmployees.map((employee) =>
        employee.id === employeeId
          ? { ...employee, status: employee.status === 'active' ? 'inactive' : 'active' }
          : employee
      )
    )
  }

  const handleEmployeeSubmit = (formData: Employee) => {
    if (editingEmployee) {
      // Update existing employee
      setEmployee((prevEmployees) =>
        prevEmployees.map((employee) =>
          employee.id === editingEmployee.id
            ? {
                ...employee,
                name: formData.name,
                gmail: formData.gmail,
                phone: formData.phone,
                role: formData.role,
                position: formData.position,
                status: formData.status.toLowerCase() === 'active' ? 'active' : 'inactive',
                last_modify: new Date().toISOString().split('T')[0],
                bank_account: employee.bank_account, // Preserve unchanged field
              }
            : employee
        )
      )
    } else {
      // Create new employee
      setEmployee((prevEmployees) => [
        ...prevEmployees,
        {
          id: prevEmployees.length + 1,
          name: formData.name,
          gmail: formData.gmail,
          phone: formData.phone,
          img: formData.img,
          role: formData.role,
          position: formData.position,
          status: formData.status.toLowerCase() === 'active' ? 'active' : 'inactive',
          start_date: formData.start_date,
          last_modify: new Date().toISOString().split('T')[0],
          bank_account: '', // Default for new employee
        },
      ])
    }
    setIsModalOpen(false)
    setEditingEmployee(null)
  }

  const openEmployeeModal = (employee: Employee | null = null) => {
    if (employee) {
      setEditingEmployee({
        id: employee.id,
        name: employee.name,
        role: employee.role,
        gmail: employee.gmail,
        phone: employee.phone,
        img: employee.img,
        position: employee.position,
        bank_account: employee.bank_account,
        status: employee.status,
        start_date: employee.start_date,
        last_modify: new Date().toISOString().split('T')[0],
      })
    } else {
      setEditingEmployee(null)
    }
    setIsModalOpen(true)
  }

  // Update the handleAction function
  const handleAction = (employeeId: number, action: 'view' | 'edit' | 'delete') => {
    if (action === 'edit') {
      const employeeToEdit = employees.find((employee) => employee.id === employeeId)
      if (employeeToEdit) {
        // Convert the role data to match RoleModalData structure
        setEditingEmployee({
          id: employeeToEdit.id,
          name: employeeToEdit.name,
          role: employeeToEdit.role,
          gmail: employeeToEdit.gmail,
          phone: employeeToEdit.phone,
          img: employeeToEdit.img === '' ? 'No Image' : employeeToEdit.img,
          position: employeeToEdit.position,
          bank_account: employeeToEdit.bank_account,
          status: employeeToEdit.status,
          start_date: employeeToEdit.start_date,
          last_modify: new Date().toISOString().split('T')[0],
        })
        setIsModalOpen(true)
      }
    } else if (action === 'delete') {
      // Handle delete
    }
  }

  const handleUpload = () => {}

  return (
    <div className="w-full h-screen flex flex-col gap-3 text-[#6B7280] px-10">
      <div className="sticky top-0 z-10 pt-5">
        <h2 className="text-3xl text-black font-bold my-3">Employee Management</h2>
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
                  id="search-documents"
                  placeholder="Type a word for search"
                  className="outline-none flex-1 bg-transparent placeholder:text-[#ABABAB] text-[#6B7280]"
                  aria-label="Search documents"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {/* Add Filter Button */}
              <FilterComponent
                ref={filterRef}
                title="Filter Document"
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
            {/* Add Button */}
            <button
              className="relative flex items-center justify-center gap-2 overflow-hidden bg-blue-600 px-4 py-2 rounded-md font-medium text-white transition-all duration-300 before:absolute before:inset-0 before:border-0 before:border-white before:duration-100 before:ease-linear hover:bg-white hover:text-blue-600 hover:shadow-md hover:shadow-blue-300 hover:before:border-[25px] group"
              onClick={() => openEmployeeModal()}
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
              <span className="relative z-10">Add Employee</span>
            </button>
            {isModalOpen && (
              <CreateEmployeeForm
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleUpload}
              />
            )}
          </div>
          {/* Active Filters Display */}
          {Object.keys(activeFilters).length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-sm text-gray-600 font-medium">Active Filters:</span>
              {Object.entries(activeFilters).map(([key, value]) => {
                if (!value || value === 'All' || value === '') return null

                return (
                  <div
                    key={key}
                    className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    <span>
                      {key === 'category'
                        ? 'Category'
                        : key === 'status'
                          ? 'Status'
                          : key === 'tag'
                            ? 'Tag'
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
      {/* Table Section */}
      <div className="flex-1 overflow-y-auto p-4 bg-white rounded-lg mb-4 scrollbarHidden">
        <div className="w-full h-full bg-white rounded-lg border border-[#E5E7EB]">
          <table className="min-w-full text-left table-fixed">
            <thead>
              <tr className="bg-[#F5F9FA] text-[#6B7280] text-sm">
                <th className="py-3 px-2 text-center w-fit">
                  <input
                    type="checkbox"
                    // checked={isAllSelected}
                    // ref={(el) => {
                    //   if (el) el.indeterminate = isIndeterminate
                    // }}
                    // onChange={(e) => handleSelectAll(e.target.checked)}
                    aria-label="Select all documents"
                    title="Select all documents"
                  />
                </th>
                <th className="px-2 py-3 w-fit">ID</th>
                <th className="px-2 py-3">Name</th>
                <th className="px-2 py-3 text-center w-fit">Role</th>
                <th className="px-2 py-3 text-center w-fit">Position</th>
                <th className="px-2 py-3 text-center w-fit">Status</th>
                <th className="px-2 py-3 text-center w-fit">Last Modified</th>
                <th className="px-2 py-3 text-center w-fit">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr className="border-t border-[#E5E7EB]" key={employee.id}>
                  <td className="py-3 px-2 text-center w-fit">
                    <input
                      type="checkbox"
                      checked={selectedEmployees.has(employee.id)}
                      // onChange={(e) => handleSelectEmployee(employee.id, e.target.checked)}
                      aria-label={`Select ${employee.name} employee`}
                      title={`Select ${employee.name} employee`}
                    />
                  </td>
                  <td className="px-2 py-3 w-fit">{employee.id}</td>
                  <td className="px-2 py-3">{employee.name}</td>
                  <td className={`px-2 py-3 text-center w-fit`}>
                    <span
                      className={`text-sm ${
                        employee.role.toLowerCase() === 'admin'
                          ? 'text-[#7E22CE] bg-[#F3E8FF] py-1.5 px-2 rounded-2xl'
                          : 'text-[#000000] bg-[#F3F4F6] py-1.5 px-2 rounded-2xl'
                      }`}
                    >
                      {employee.role}
                    </span>
                  </td>
                  {/* <td className={`px-2 py-3 text-left w-fit`}>{employee.position}</td> */}
                  <td className="px-2 py-3 text-left w-fit">{employee.position}</td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={employee.status === 'active'}
                        onChange={() => toggleStatus(employee.id)}
                        className="sr-only peer"
                        aria-label={`Toggle status for ${employee.name} employee`}
                      />
                      <div
                        className={`
                          relative w-13 h-7 rounded-full after:content-['']
                          after:absolute after:top-0.5 after:left-0.5
                          after:rounded-full after:w-5 after:h-5 after:transition-all
                          peer-checked:after:translate-x-6 cursor-pointer border-2
                          ${
                            employee.status === 'active'
                              ? 'bg-[#DCFCE7] border-[#15803D] after:bg-[#15803D]'
                              : 'bg-[#FEE2E2] border-[#B91C1C] after:bg-[#B91C1C]'
                          }
                        `}
                        onClick={() => toggleStatus(employee.id)}
                      ></div>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center w-fit">{employee.last_modify}</td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="relative group inline-block">
                      <button
                        type="button"
                        className="flex items-center justify-center rounded px-2 py-1 bg-white text-[#6B7280] text-sm"
                        aria-label={`Actions for ${employee.name} employee`}
                        title={`Actions for ${employee.name} employee`}
                      >
                        {<icon.actionIcon />}
                      </button>
                      <div className="absolute right-0 mt-1 w-max bg-white border border-[#E5E7EB] rounded-lg shadow-lg z-10 hidden group-hover:block">
                        <div className="py-1">
                          <button
                            className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            onClick={() => handleAction(employee.id, 'view')}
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
                            onClick={(e) => {
                              e.stopPropagation()
                              const roleToEdit = employees.find((r) => r.id === employee.id)
                              if (roleToEdit) openEmployeeModal(roleToEdit)
                            }}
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
                            // onClick={() => handleAction(employee.id, 'delete')}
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
                {filteredEmployees.length > 0 ? '1' : '0'}-{filteredEmployees.length}
              </span>{' '}
              of <span className="font-medium">{employees.length}</span> Employee
              {Object.keys(activeFilters).length > 0 && (
                <span className="text-blue-600 ml-2">({filteredEmployees.length} filtered)</span>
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
              <button className="px-3 py-1 rounded border bg-[#062D74] text-white font-medium">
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
      <CreateEmployeeModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingEmployee(null)
        }}
        onSubmit={handleEmployeeSubmit}
        editData={editingEmployee}
      />
    </div>
  )
}

export default AdminEmployeeManagement
