import FilterComponent from '@/components/Filter'
import { icon } from '@/components/Icon'
import { learningPathData, moduleData } from '@/data/SampleData'
import { getTagClass } from '@/utils/TagUtils'
import { useRouter } from 'next/navigation'
import { useMemo, useRef, useState } from 'react'
import CreateModuleModal from '../CreateModuleModal'

type Module = {
  id: number
  name: string
  category: string
  status: number
  create_date: string
  tag: string[]
  learning_path: number[]
  description: string
  last_modify: string
}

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
  const [isModelOpen, setIsModalOpen] = useState(false)
  const filterRef = useRef<{
    resetFilters: () => void
    resetSingleFilter: (key: string) => void
  }>(null)

  const router = useRouter()

  const modules: Module[] = moduleData
  const tabs = ['Published', 'Draft', 'Archived']

  const statusMap: Record<string, number> = {
    Published: 1,
    Draft: 2,
    Archived: 3,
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
    const uniqueTags = Array.from(new Set(moduleData.flatMap((module) => module.tag)))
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
    const currentStatus = statusMap[activeTab]

    return modules.filter((module) => {
      // Tab-based status filter
      if (currentStatus !== undefined && module.status !== currentStatus) {
        return false
      }

      // Search by name
      if (searchTerm && !module.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false
      }

      // Category filter
      if (activeFilters.category && activeFilters.category !== 'All') {
        if (module.category.toLowerCase() !== (activeFilters.category as string).toLowerCase()) {
          return false
        }
      }

      // Learning Path count filter (or change to ID-based filter if needed)
      const learningPathFilter = activeFilters.learning_path
      if (
        learningPathFilter !== undefined &&
        learningPathFilter !== '' &&
        module.learning_path.length !== Number(learningPathFilter)
      ) {
        return false
      }

      // Tag filter
      if (activeFilters.tag && activeFilters.tag !== 'All') {
        const filterTag = (activeFilters.tag as string).toLowerCase()
        const moduleTags = module.tag.map((t) => t.toLowerCase())
        if (!moduleTags.includes(filterTag)) return false
      }

      // Create Date filter
      if (activeFilters.create_date && activeFilters.create_date !== 'Today') {
        const currentDate = new Date()
        currentDate.setHours(0, 0, 0, 0)
        const moduleDate = new Date(module.create_date)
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
        const moduleDate = new Date(module.last_modify)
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
  }, [modules, activeTab, searchTerm, activeFilters])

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
      <div className="bg-white border rounded-md shadow-lg z-10 max-h-60">
        <div className="py-2 px-3 space-y-1 min-w-max">
          {matchedPaths.length > 0 ? (
            matchedPaths.map((path) => (
              <div key={path.id} className="text-sm whitespace-nowrap">
                <span className="font-medium text-blue-600">{path.id}</span> -{' '}
                <span className="text-gray-700">{path.title}</span>
              </div>
            ))
          ) : (
            <div className="text-sm italic text-gray-400">No paths found</div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-screen flex flex-col gap-3 text-[#6B7280] px-10 overflow-auto custom-scrollbar">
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
            <CreateModuleModal
              isOpen={isModelOpen}
              onClose={() => setIsModalOpen(false)}
              onSubmit={handleClearAll}
              titleModal="Create Module"
            />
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
        </div>
      </div>

      {/* Module List */}
      <div className="mt-3 gap-3">
        {filteredModules.length > 0 ? (
          filteredModules.map((module) => (
            <div
              key={module.id}
              className="bg-white px-5 py-3 my-3 rounded-xl shadow-lg flex flex-col"
            >
              <div className="flex flex-row justify-between">
                <h2 className="text-black font-semibold text-lg">{module.name}</h2>
                <h2
                  className={`text-lg text-left mr-2 ${
                    module.category.toLowerCase() === 'frontend'
                      ? 'text-[#1F77B4]'
                      : 'text-[#FF7F0E]'
                  }`}
                >
                  {module.category}
                </h2>
              </div>
              <p className="text-[#5C636A] text-sm font-light mt-1">{module.description}</p>
              <div className="flex flex-row gap-2 text-[#0B1215] text-sm mt-5 mb-3">
                <div className="flex flex-row gap-1">
                  <span className="font-bold">ID:</span>
                  <span className="font-light">{module.id}</span>
                </div>
                <div className="w-px bg-gray-600 h-6"></div>
                <div className="flex flex-row gap-1">
                  <span className="font-bold">Create Date:</span>
                  <span className="font-light">{module.create_date}</span>
                </div>
                <div className="w-px bg-gray-600 h-6"></div>
                <div className="flex flex-row gap-1">
                  <span className="font-bold">Modify Date:</span>
                  <span className="font-light">{module.last_modify}</span>
                </div>
                <div className="w-px bg-gray-600 h-6"></div>
                <div className="flex flex-row gap-1 ">
                  <span className="font-bold">Learning Path:</span>
                  <div className="relative group items-center">
                    <button
                      type="button"
                      className="flex rounded text-[#6B7280] text-sm gap-1 focus:outline-none items-center"
                      aria-label={`View learning paths for ${module.name}`}
                    >
                      <span>{module.learning_path.length}</span>
                      <span className="transform transition-transform duration-200 group-hover:rotate-180">
                        {<icon.chevronDown />}
                      </span>
                    </button>

                    {/* Dropdown content shown on hover */}
                    <div className="opacity-0 group-hover:opacity-100 absolute top-full left-0 mt-2 w-64 bg-white border rounded-md shadow-lg z-10 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
                      <LearningPathDropdown ids={module.learning_path} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-200 w-full h-[1px]"></div>
              <div className="flex flex-row items-center justify-between">
                <div>
                  <ul className="py-2 overflow-y-auto text-gray-700 flex flex-row flex-wrap gap-2">
                    {module.tag.map((tag, index) => {
                      const tagClass = getTagClass(tag)
                      return (
                        <li key={index}>
                          <span className={`${tagClass} border-2 rounded-2xl text-sm px-2.5 py-1`}>
                            {tag}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
                <div className="pt-2">
                  <button
                    className="bg-[#edecec] text-black px-3 mx-3 py-1 rounded-md"
                    onClick={() => {
                      if (!module.name) {
                        alert('Please enter a module title first.')
                        return
                      }
                      router.push(
                        `/module-management/preview/${encodeURIComponent(
                          module.name.toLowerCase().replace(/\s+/g, '_')
                        )}`
                      )
                    }}
                  >
                    Preview
                  </button>
                  <button className="bg-[#3B82F6] text-white px-3 mx-3 py-1 rounded-md">
                    Edit
                  </button>
                  <button className="bg-[#EF4444] text-white px-3 py-1 rounded-md">Delete</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic mt-5">No modules found.</p>
        )}
      </div>
    </div>
  )
}

export default AdminModuleManagement
