import FilterComponent from '@/components/Filter'
import { icon } from '@/components/Icon'
import { documentsData } from '@/data/SampleData'
import { getTagClass } from '@/utils/TagUtils'
import { useEffect, useRef, useState } from 'react'
import UploadDocumentModal from '../UploadDocumentModal'
import ConfirmDialog from '@/components/DeleteConfirmationDialog'

type Document = {
  id: number
  title: string
  category: string
  status: string
  tags: string[]
  file: File | string
  description: string
  last_modify: string
}
const documentData: Document[] = documentsData.map((doc) => ({
  id: doc.id,
  title: doc.title,
  category: doc.category,
  status: doc.status,
  tags: doc.tags,
  file: '',
  last_modify: doc.last_modify,
  description: doc.description,
}))
type FilterConfig = {
  key: string
  label: string
  type: 'dropdown' | 'number'
  defaultValue?: string | number
  options?: Array<{ value: string | number; label: string }>
}

const AdminDocumentManagement = () => {
  const [activeFilters, setActiveFilters] = useState<Record<string, unknown>>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const filterRef = useRef<{ resetFilters: () => void; resetSingleFilter: (key: string) => void }>(
    null
  )
  const [documents, setDocuments] = useState<Document[]>(documentData)
  const [editingDocument, setEditingDocument] = useState<Document | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState<{
    isOpen: boolean
    docId: number | null
  }>({
    isOpen: false,
    docId: null,
  })
  const [activeDropdown, setActiveDropdown] = useState<{
    type: 'tag' | 'actions'
    id: number
  } | null>(null)
  // Refs for dropdown containers
  const tagDropdownRefs = useRef<Map<number, HTMLDivElement>>(new Map())
  const actionsDropdownRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  const filterConfig: FilterConfig[] = [
    {
      key: 'category',
      label: 'Category',
      type: 'dropdown',
      defaultValue: 'All',
      options: [
        { value: 'All', label: 'All' },
        { value: 'frontend', label: 'Frontend' },
        { value: 'backend', label: 'Backend' },
      ],
    },
    {
      key: 'tag',
      label: 'Tag',
      type: 'dropdown',
      defaultValue: 'All',
      options: [
        { value: 'All', label: 'All' },
        { value: 'getting started', label: 'Getting Started' },
        { value: 'guide', label: 'Guide' },
        { value: 'api', label: 'API' },
      ],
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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      let isOutside = true

      // Check if click is inside any dropdown
      for (const ref of [
        ...tagDropdownRefs.current.values(),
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

  const filteredDocuments = documents.filter((doc) => {
    // Search by name
    if (searchTerm && !doc.title.toLowerCase().includes(searchTerm.toLowerCase())) return false

    // Category filter
    if (activeFilters.category && activeFilters.category !== 'All') {
      if (doc.category.toLowerCase() !== String(activeFilters.category).toLowerCase()) return false
    }

    // Tag filter
    if (activeFilters.tag && activeFilters.tag !== 'All') {
      if (!doc.tags.includes(String(activeFilters.tag))) return false
    }

    // Status filter
    if (activeFilters.status && activeFilters.status !== 'All') {
      const isActive = activeFilters.status === 'Active'
      if ((isActive && doc.status !== 'active') || (!isActive && doc.status !== 'inactive'))
        return false
    }

    // Last Modify filter
    if (activeFilters.lastModify && activeFilters.lastModify !== 'Today') {
      const currentDate = new Date()
      currentDate.setHours(0, 0, 0, 0)
      const docDate = new Date(doc.last_modify)
      docDate.setHours(0, 0, 0, 0)
      const diffTime = currentDate.getTime() - docDate.getTime()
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

  const [selectedDocuments, setSelectedDocuments] = useState<Set<number>>(new Set())

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allDocumentIds = new Set(documents.map((document) => document.id))
      setSelectedDocuments(allDocumentIds)
    } else {
      setSelectedDocuments(new Set())
    }
  }

  const handleSelectDocument = (docId: number, checked: boolean) => {
    const newSelectedDocs = new Set(selectedDocuments)
    if (checked) newSelectedDocs.add(docId)
    else newSelectedDocs.delete(docId)
    setSelectedDocuments(newSelectedDocs)
  }

  const isAllSelected = selectedDocuments.size === documents.length && documents.length > 0
  const isIndeterminate = selectedDocuments.size > 0 && selectedDocuments.size < documents.length

  const toggleStatus = (docId: number) => {
    setDocuments((prevDocuments) =>
      prevDocuments.map((document) =>
        document.id === docId
          ? { ...document, status: document.status === 'active' ? 'inactive' : 'active' }
          : document
      )
    )
  }

  const handleAction = (docId: number, action: 'view' | 'edit' | 'delete') => {
    const document = documents.find((doc) => doc.id === docId)
    if (!document) return

    if (action === 'edit') {
      setEditingDocument(document)
      setIsModalOpen(true)
    } else if (action === 'delete') {
      setShowConfirmDialog({ isOpen: true, docId })
    } else if (action === 'view') {
      console.log('Viewing document:', document)
      // You can implement view logic here
    }
  }

  const handleUpload = (newDocument: {
    title: string
    category: string
    status: string
    tags: string[]
    file: string | File
    description: string
  }) => {
    if (editingDocument) {
      // Update existing document
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === editingDocument.id
            ? {
                ...doc,
                title: newDocument.title,
                category: newDocument.category,
                status: newDocument.status,
                tags: newDocument.tags,
                file: newDocument.file,
                description: newDocument.description,
                last_modify: new Date().toISOString().split('T')[0],
              }
            : doc
        )
      )
      setEditingDocument(null) // Clear editing state
    } else {
      // Add new document
      const documentToAdd: Document = {
        id: documents.length + 1,
        title: newDocument.title,
        category: newDocument.category,
        status: newDocument.status,
        tags: newDocument.tags,
        file: newDocument.file,
        description: newDocument.description,
        last_modify: new Date().toISOString().split('T')[0],
      }
      setDocuments([...documents, documentToAdd])
    }

    setIsModalOpen(false)
  }

  return (
    <div className="w-full h-screen flex flex-col gap-3 text-[#6B7280] px-10">
      <div className="sticky top-0 z-10 pt-5">
        <h2 className="text-3xl text-black font-bold my-3">Document Management</h2>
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
            {/* Upload Button */}
            <button
              className="relative flex items-center justify-center gap-2 overflow-hidden bg-blue-600 px-4 py-2 rounded-md font-medium text-white transition-all duration-300 before:absolute before:inset-0 before:border-0 before:border-white before:duration-100 before:ease-linear hover:bg-white hover:text-blue-600 hover:shadow-md hover:shadow-blue-300 hover:before:border-[25px] group"
              onClick={() => setIsModalOpen(true)}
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
              <span className="relative z-10">Upload</span>
            </button>
            {isModalOpen && (
              <UploadDocumentModal
                isOpen={isModalOpen}
                onClose={() => {
                  setIsModalOpen(false)
                  setEditingDocument(null)
                }}
                onUpload={handleUpload}
                editData={editingDocument} // Pass editing data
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
                    aria-label="Select all documents"
                    title="Select all documents"
                  />
                </th>
                <th className="px-2 py-3 w-fit">ID</th>
                <th className="px-2 py-3">Document Name</th>
                <th className="px-2 py-3 text-center w-fit">Category</th>
                <th className="px-2 py-3 text-center w-fit">Tag</th>
                <th className="px-2 py-3 text-center w-fit">Status</th>
                <th className="px-2 py-3 text-center w-fit">Last Modified</th>
                <th className="px-2 py-3 text-center w-fit">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map((document) => (
                <tr className="border-t border-[#E5E7EB]" key={document.id}>
                  <td className="py-3 px-2 text-center w-fit">
                    <input
                      type="checkbox"
                      checked={selectedDocuments.has(document.id)}
                      onChange={(e) => handleSelectDocument(document.id, e.target.checked)}
                      aria-label={`Select ${document.title} document`}
                      title={`Select ${document.title} document`}
                    />
                  </td>
                  <td className="px-2 py-3 w-fit">{document.id}</td>
                  <td className="px-2 py-3">{document.title}</td>
                  <td
                    className={`px-2 py-3 text-center w-fit ${
                      document.category === 'frontend' ? 'text-[#1F77B4]' : 'text-[#FF7F0E]'
                    }`}
                  >
                    {document.category}
                  </td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="relative group inline-block">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown?.id === document.id && activeDropdown.type === 'tag'
                              ? null
                              : { type: 'tag', id: document.id }
                          )
                        }
                        className="flex items-center justify-between rounded px-2 py-1 bg-white text-[#6B7280] text-sm gap-3 mx-auto"
                        aria-label={`View tags for ${document.title} document`}
                        title={`View tags for ${document.title} document`}
                      >
                        <span>{document.tags.length}</span>
                        {document.tags.length > 0 && (
                          <span
                            className={`transition-transform duration-200 ${
                              activeDropdown?.id === document.id && activeDropdown?.type === 'tag'
                                ? 'rotate-180'
                                : ''
                            }`}
                          >
                            {<icon.chevronDown />}
                          </span>
                        )}
                      </button>
                      {activeDropdown?.type === 'tag' && activeDropdown.id === document.id && (
                        <div
                          ref={(el) => {
                            if (el) tagDropdownRefs.current.set(document.id, el)
                            else tagDropdownRefs.current.delete(document.id)
                          }}
                          className="absolute left-1/2 -translate-x-1/2 mt-1 w-60 bg-white rounded-lg shadow-sm border border-[#E5E7EB] z-10"
                        >
                          <ul className="py-2 overflow-y-auto text-gray-700 flex flex-row flex-wrap gap-2 px-2">
                            {document.tags.length > 0 ? (
                              document.tags.map((tag, index) => {
                                const tagClass = getTagClass(tag)
                                return (
                                  <li key={index}>
                                    <span className={`tag-badge ${tagClass}`}>{tag}</span>
                                  </li>
                                )
                              })
                            ) : (
                              <span className="text-gray-400 italic">No tag</span>
                            )}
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
                            Add new tag
                          </a>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={document.status === 'active'}
                        onChange={() => toggleStatus(document.id)}
                        className="sr-only peer"
                        aria-label={`Toggle status for ${document.title} document`}
                      />
                      <div
                        className={`
                          relative w-13 h-7 rounded-full after:content-['']
                          after:absolute after:top-0.5 after:left-0.5
                          after:rounded-full after:w-5 after:h-5 after:transition-all
                          peer-checked:after:translate-x-6 cursor-pointer border-2
                          ${
                            document.status === 'active'
                              ? 'bg-[#DCFCE7] border-[#15803D] after:bg-[#15803D]'
                              : 'bg-[#FEE2E2] border-[#B91C1C] after:bg-[#B91C1C]'
                          }
                        `}
                        onClick={() => toggleStatus(document.id)}
                      ></div>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center w-fit">{document.last_modify}</td>
                  <td className="px-2 py-3 text-center w-fit">
                    <div className="relative group inline-block">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown?.id === document.id && activeDropdown.type === 'actions'
                              ? null
                              : { type: 'actions', id: document.id }
                          )
                        }
                        className="flex items-center justify-center rounded px-2 py-1 bg-white text-[#6B7280] text-sm"
                        aria-label={`Actions for ${document.title} document`}
                        title={`Actions for ${document.title} document`}
                      >
                        {<icon.actionIcon />}
                      </button>
                      {activeDropdown?.type === 'actions' && activeDropdown.id === document.id && (
                        <div
                          ref={(el) => {
                            if (el) actionsDropdownRefs.current.set(document.id, el)
                            else actionsDropdownRefs.current.delete(document.id)
                          }}
                          className="absolute right-0 mt-1 w-max bg-white border border-[#E5E7EB] rounded-lg shadow-lg z-10"
                        >
                          <div className="py-1">
                            <button
                              className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                              onClick={() => handleAction(document.id, 'view')}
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
                              onClick={() => handleAction(document.id, 'edit')}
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
                              onClick={() => handleAction(document.id, 'delete')}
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
                      )}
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
                {filteredDocuments.length > 0 ? '1' : '0'}-{filteredDocuments.length}
              </span>{' '}
              of <span className="font-medium">{documents.length}</span> Documents
              {Object.keys(activeFilters).length > 0 && (
                <span className="text-blue-600 ml-2">({filteredDocuments.length} filtered)</span>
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
      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showConfirmDialog.isOpen}
        title="Delete Document"
        message={`Are you sure you want to delete "${documents.find((d) => d.id === showConfirmDialog.docId)?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={() => {
          if (showConfirmDialog.docId !== null) {
            setDocuments((prev) => prev.filter((doc) => doc.id !== showConfirmDialog.docId))
          }
          setShowConfirmDialog({ isOpen: false, docId: null })
        }}
        onCancel={() => setShowConfirmDialog({ isOpen: false, docId: null })}
      />
    </div>
  )
}

export default AdminDocumentManagement
