import ConfirmDialog from '@/components/DeleteConfirmationDialog'
import FilterComponent from '@/components/Filter'
import { icon } from '@/components/Icon'
import NotFoundResult from '@/components/NotFoundResult'
import { learningPathData, moduleData } from '@/data/SampleData'
import { Course } from '@/utils/ModuleType'
import { getTagClass } from '@/utils/TagUtils'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import CreateCourseModal from '../CreateCourseModal'

type FilterConfig = {
  key: string
  label: string
  type: 'dropdown' | 'number'
  defaultValue?: string | number
  options?: Array<{ value: string | number; label: string }>
}

const AdminModuleManagement = () => {
  const [activeFilters, setActiveFilters] = useState<Record<string, unknown>>({})
  const [activeTab, setActiveTab] = useState('Published')
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const filterRef = useRef<{
    resetFilters: () => void
    resetSingleFilter: (key: string) => void
  }>(null)
  const [expandedModules, setExpandedModules] = useState<number | null>(null)
  const router = useRouter()

  const [courses, setCourses] = useState<Course[]>(moduleData)
  const tabs = ['Published', 'Draft', 'Archived']

  const [isHovered, setIsHovered] = useState(false)
  const dropdownRef = useRef<HTMLButtonElement>(null)
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 })
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState<{
    isOpen: boolean
    courseId: number | null
  }>({
    isOpen: false,
    courseId: null,
  })

  useEffect(() => {
    if (isHovered && dropdownRef.current) {
      const btnRect = dropdownRef.current.getBoundingClientRect()
      setDropdownPosition({
        top: btnRect.bottom + window.scrollY,
        left: btnRect.left + window.scrollX,
      })
    }
  }, [isHovered])

  const toggleExpanded = (pathId: number) => {
    setExpandedModules((current) => (current === pathId ? null : pathId))
  }

  // Dynamically generate category options from moduleData
  const categoryOptions = useMemo(() => {
    const uniqueCategories = Array.from(new Set(moduleData.map((module) => module.category)))
    return [
      { value: 'All', label: 'All' },
      ...uniqueCategories.map((category) => ({ value: category, label: category })),
    ]
  }, [])

  // Dynamically generate tag options from moduleData
  const tagOptions = useMemo(() => {
    const uniqueTags = Array.from(new Set(moduleData.flatMap((module) => module.tags)))
    return [
      { value: 'All', label: 'All' },
      ...uniqueTags.map((tag) => ({ value: tag, label: tag })),
    ]
  }, [])

  // Dynamically generate learning path options from learningPathData
  const learningPathOptions = useMemo(() => {
    return [
      { value: 'All', label: 'All' },
      ...learningPathData.map((path) => ({
        value: path.id.toString(),
        label: `${path.id} - ${path.title}`,
      })),
    ]
  }, [])

  const filterConfig: FilterConfig[] = [
    {
      key: 'category',
      label: 'Category',
      type: 'dropdown',
      defaultValue: 'All',
      options: categoryOptions,
    },
    {
      key: 'tag',
      label: 'Tag',
      type: 'dropdown',
      defaultValue: 'All',
      options: tagOptions,
    },
    {
      key: 'learningPath',
      label: 'Learning Path',
      type: 'dropdown',
      defaultValue: 'All',
      options: learningPathOptions,
    },
    {
      key: 'createDate',
      label: 'Create Date',
      type: 'dropdown',
      defaultValue: 'Today',
      options: [
        { value: 'Today', label: 'Today' },
        { value: 'Yesterday', label: 'Yesterday' },
        { value: 'Last Week', label: 'Last Week' },
        { value: 'Last Month', label: 'Last Month' },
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

  const filteredModules = useMemo(() => {
    return courses.filter((course) => {
      // Tab-based status filter
      if (course.status.toLowerCase() !== activeTab.toLowerCase()) {
        return false
      }

      // Search by name
      if (searchTerm && !course.title.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false
      }

      // Category filter
      if (activeFilters.category && activeFilters.category !== 'All') {
        if (course.category.toLowerCase() !== (activeFilters.category as string).toLowerCase()) {
          return false
        }
      }

      // Learning Path count filter (or change to ID-based filter if needed)
      const learningPathFilter = activeFilters.learning_path
      if (
        learningPathFilter !== undefined &&
        learningPathFilter !== '' &&
        course.learning_path.length !== Number(learningPathFilter)
      ) {
        return false
      }

      // Tag filter
      if (activeFilters.tag && activeFilters.tag !== 'All') {
        const filterTag = (activeFilters.tag as string).toLowerCase()
        const courseTags = course.tags.map((t) => t.toLowerCase())
        if (!courseTags.includes(filterTag)) return false
      }

      // Create Date filter
      if (activeFilters.create_date && activeFilters.create_date !== 'Today') {
        const currentDate = new Date()
        currentDate.setHours(0, 0, 0, 0)
        const moduleDate = new Date(course.create_date)
        moduleDate.setHours(0, 0, 0, 0)
        const diffTime = currentDate.getTime() - moduleDate.getTime()
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

        switch (activeFilters.create_date) {
          case 'Yesterday':
            if (diffDays !== 1) return false
            break
          case 'Last Week':
            if (diffDays < 2 || diffDays > 7) return false
            break
          case 'Last Month':
            if (diffDays < 2 || diffDays > 30) return false
            break
          default:
            break
        }
      }

      // Last Modify filter
      if (activeFilters.lastModify && activeFilters.lastModify !== 'Today') {
        const currentDate = new Date()
        currentDate.setHours(0, 0, 0, 0)
        const moduleDate = new Date(course.last_modify)
        moduleDate.setHours(0, 0, 0, 0)
        const diffTime = currentDate.getTime() - moduleDate.getTime()
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

        switch (activeFilters.lastModify) {
          case 'Yesterday':
            if (diffDays !== 1) return false
            break
          case 'Last Week':
            if (diffDays < 2 || diffDays > 7) return false
            break
          case 'Last Month':
            if (diffDays < 2 || diffDays > 30) return false
            break
          default:
            break
        }
      }

      return true
    })
  }, [courses, activeTab, searchTerm, activeFilters])

  const handleApplyFilter = (filters: Record<string, unknown>) => {
    setActiveFilters(filters)
  }

  const handleClearAll = () => {
    setActiveFilters({})
    if (filterRef.current) {
      filterRef.current.resetFilters()
    }
  }

  const LearningPathDropdown = ({ ids }: { ids: number[] }) => {
    const matchedPaths = learningPathData.filter((item) => ids.includes(item.id))

    return (
      <div className="bg-white border rounded-md shadow-lg z-10 max-h-60 overflow-hidden">
        <div className="py-2 px-3 space-y-1 max-w-xs overflow-y-auto custom-scrollbar">
          {matchedPaths.length > 0 ? (
            matchedPaths.map((path) => (
              <div
                key={path.id}
                className="text-sm whitespace-nowrap overflow-hidden text-ellipsis"
              >
                <span className="font-medium text-blue-600">{path.id}</span> -{' '}
                <span className="text-gray-700 truncate max-w-[180px] inline-block align-middle">
                  {path.title}
                </span>
              </div>
            ))
          ) : (
            <div className="text-sm italic text-gray-400">No paths found</div>
          )}
        </div>
      </div>
    )
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Frontend':
        return 'bg-[#1F77B4]'
      case 'Backend':
        return 'bg-[#FF7F0E]'
      default:
        return 'bg-gray-300'
    }
  }

  const handleCourseCreate = (newCourse: Course) => {
    if (editingCourse) {
      setCourses((prev) =>
        prev.map((c) =>
          c.id === editingCourse.id
            ? {
                ...c,
                title: newCourse.title,
                category: newCourse.category,
                status: newCourse.status,
                tags: newCourse.tags,
                file: newCourse.file,
                description: newCourse.description,
                learning_path: newCourse.learning_path,
                quiz: newCourse.quiz,
                create_date: newCourse.create_date,
                last_modify: new Date().toISOString(),
              }
            : c
        )
      )
      setEditingCourse(null)
    } else {
      const courseToAdd: Course = {
        id: Math.max(0, ...courses.map((c) => c.id)) + 1,
        title: newCourse.title,
        category: newCourse.category,
        status: newCourse.status,
        tags: newCourse.tags,
        file: newCourse.file,
        description: newCourse.description,
        learning_path: newCourse.learning_path,
        quiz: newCourse.quiz,
        create_date: new Date().toISOString(),
        last_modify: new Date().toISOString(),
      }
      setCourses([...courses, courseToAdd])
    }

    setIsModalOpen(false)
  }

  const handleAction = (courseId: number, action: 'view' | 'edit' | 'delete') => {
    const course = courses.find((c) => c.id === courseId)
    if (!course) return

    if (action === 'edit') {
      setEditingCourse(course)
      setIsModalOpen(true)
    } else if (action === 'delete') {
      setShowConfirmDialog({ isOpen: true, courseId })
    } else if (action === 'view') {
      console.log('Viewing document:', course)
      // You can implement view logic here
    }
  }

  return (
    <div className="w-full h-screen flex flex-col gap-3 text-[#6B7280] px-10">
      <div className="pt-5 bg-gray-100">
        <h2 className="text-3xl text-black font-bold my-3">Module Management</h2>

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
                  placeholder="Type a word for search"
                  className="outline-none flex-1 bg-transparent placeholder:text-[#ABABAB] text-[#6B7280]"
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
            {/* Create Button */}
            <button
              className="relative flex items-center justify-center gap-2 overflow-hidden bg-blue-600 px-4 py-2 rounded-md font-medium text-white transition-all duration-300 before:absolute before:inset-0 before:border-0 before:border-white before:duration-100 before:ease-linear hover:bg-white hover:text-blue-600 hover:shadow-md hover:shadow-blue-300 group"
              onClick={() => setIsModalOpen(true)}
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
              <span>Create Module</span>
            </button>
          </div>

          {/* Active Filters Display */}
          {Object.keys(activeFilters).length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-sm text-gray-600 font-medium">Active Filters:</span>
              {Object.entries(activeFilters).map(([key, value]) => {
                if (!value || value === 'All') return null
                return (
                  <div
                    key={key}
                    className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    <span>
                      {key === 'category'
                        ? 'Category'
                        : key === 'tag'
                          ? 'Tag'
                          : key == 'learningPath'
                            ? 'Learning Path '
                            : key === 'createDate'
                              ? 'Create Date'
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

          <div className="flex flex-wrap items-center gap-5 mt-3">
            {/* Tabs for Status */}
            <div className="flex flex-row gap-2 bg-[#e5e6e7] p-1 rounded-lg text-sm">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-md transition-all duration-200 capitalize ${
                    activeTab === tab
                      ? 'bg-white text-black shadow-sm'
                      : 'text-gray-700 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Category Legend */}
            <div className="flex flex-row items-center gap-3 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <span className="bg-[#1F77B4] w-3 h-3 rounded inline-block"></span>
                <span>Frontend</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="bg-[#FF7F0E] w-3 h-3 rounded inline-block"></span>
                <span>Backend</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="bg-[#9e9e9e] w-3 h-3 rounded inline-block"></span>
                <span>Other</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Module List */}
      <div className="space-y-2 mt-4">
        {filteredModules.length > 0 ? (
          filteredModules.map((module) => (
            <div
              key={module.id}
              className="flex bg-white border border-gray-200 flex-col rounded-lg overflow-hidden"
            >
              <div className="flex flex-row">
                {/* Category Badge - Left Side */}
                <div className={`w-2 ${getCategoryColor(module.category)}`}></div>
                <div
                  className="flex items-center w-full justify-between p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => {
                    toggleExpanded(module.id)
                  }}
                >
                  <h3 className="text-lg font-medium text-gray-900">{module.title}</h3>
                  <icon.chevronDown
                    className={`w-5 h-5 text-gray-400 transform transition-transform ${
                      expandedModules === module.id ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </div>
              {/* Expanded Content */}
              {expandedModules === module.id && (
                <div className="flex flex-row">
                  <div className={`w-2 ${getCategoryColor(module.category)}`}></div>
                  <div className="border-t border-gray-200 px-6 py-3 bg-gray-50 w-full">
                    <div className="mb-2">
                      <p className="text-gray-700 mb-5">{module.description}</p>

                      {/* module Details */}
                      <div className="flex flex-row items-center gap-4 text-sm text-gray-600 mb-4">
                        <div>
                          <span className="font-semibold text-gray-800">ID: </span>
                          {module.id}
                        </div>
                        <div className="w-2 h-2 rounded-3xl bg-gray-500"></div>
                        <div>
                          <span className="font-semibold text-gray-800">Created: </span>
                          {new Date(module.create_date).toLocaleDateString()}
                        </div>
                        <div className="w-2 h-2 rounded-3xl bg-gray-500"></div>
                        <div>
                          <span className="font-semibold text-gray-800">Last Modify: </span>
                          {new Date(module.last_modify).toLocaleDateString()}
                        </div>
                        <div className="w-2 h-2 rounded-3xl bg-gray-500"></div>
                        <div className="flex flex-row gap-1">
                          <span className="font-bold">Learning Path:</span>
                          <div className="relative group items-center">
                            <div
                              className="relative"
                              onMouseEnter={() => setIsHovered(true)}
                              onMouseLeave={() => setIsHovered(false)}
                            >
                              <button
                                type="button"
                                ref={dropdownRef}
                                className="flex rounded text-[#6B7280] text-sm gap-1 focus:outline-none items-center"
                                aria-label={`View learning paths for ${module.title}`}
                              >
                                <span>{module.learning_path.length}</span>
                                <span className="transform transition-transform duration-200 group-hover:rotate-180">
                                  {<icon.chevronDown />}
                                </span>
                              </button>

                              {/* Dropdown using fixed positioning */}
                              {isHovered && (
                                <div
                                  className="bg-white border rounded-md shadow-lg z-[9999] w-64 transition-opacity duration-200"
                                  style={{
                                    position: 'fixed',
                                    top: dropdownPosition.top,
                                    left: dropdownPosition.left,
                                    opacity: isHovered ? 1 : 0,
                                    pointerEvents: isHovered ? 'auto' : 'none',
                                  }}
                                >
                                  <LearningPathDropdown ids={module.learning_path} />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action and Tag section */}
                      <div className="flex flex-row justify-between">
                        {/* Tags */}
                        <div>
                          <ul className="py-2 overflow-y-auto text-gray-700 flex flex-row flex-wrap gap-2">
                            {module.tags.map((tag, index) => {
                              const tagClass = getTagClass(tag)
                              return (
                                <li key={index}>
                                  <span
                                    className={`${tagClass} border-2 rounded-2xl text-sm px-2.5 py-1`}
                                  >
                                    {tag}
                                  </span>
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                        {/* Action Buttons */}
                        <div className="flex items-center gap-3">
                          {/* <button
                            className="bg-[#edecec] text-black rounded-md px-4 py-2"
                            onClick={() => {
                              if (!module.title) {
                                alert('Please enter a module title first.')
                                return
                              }
                              router.push(
                                `/module-management/preview/${encodeURIComponent(
                                  module.title.toLowerCase().replace(/\s+/g, '_')
                                )}`
                              )
                            }}
                          >
                            Preview
                          </button> */}
                          <button
                            className="bg-[#edecec] text-black rounded-md px-4 py-2"
                            onClick={() => {
                              if (!module.title) {
                                alert('Please enter a module title first.')
                                return
                              }
                              router.push(
                                `/module-management/preview/sample` // Using fixed 'sample' route
                              )
                            }}
                          >
                            Preview
                          </button>
                          <button
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            // onClick={() => {
                            //   // setSelectedModule(module) // Set the selected module for edit
                            //   setIsModalOpen(true)
                            // }}
                            onClick={() => handleAction(module.id, 'edit')}
                          >
                            Edit
                          </button>
                          <button
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            onClick={() => handleAction(module.id, 'delete')}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <NotFoundResult text="No learning paths found!" />
        )}
      </div>

      {isModalOpen && (
        <CreateCourseModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setEditingCourse(null)
          }}
          onSubmit={handleCourseCreate}
          editData={editingCourse}
        />
      )}
      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showConfirmDialog.isOpen}
        title="Delete Document"
        message={`Are you sure you want to delete "${courses.find((c) => c.id === showConfirmDialog.courseId)?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={() => {
          if (showConfirmDialog.courseId !== null) {
            setCourses((prev) => prev.filter((course) => course.id !== showConfirmDialog.courseId))
          }
          setShowConfirmDialog({ isOpen: false, courseId: null })
        }}
        onCancel={() => setShowConfirmDialog({ isOpen: false, courseId: null })}
      />
    </div>
  )
}

export default AdminModuleManagement
