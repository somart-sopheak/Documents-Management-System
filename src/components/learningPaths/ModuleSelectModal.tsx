// components/ModuleSelectionModal.tsx
'use client'

import { Course } from '@/utils/ModuleType'
import { useState } from 'react'
import { createPortal } from 'react-dom'

// type Module = {
//   id: number
//   name: string
//   category: string
//   status: number
//   create_date: string
//   tag: string[]
//   learning_path: number[]
//   description: string
//   last_modify: string
//   content: ContentBlock[]
// }

type ModuleSelectionModalProps = {
  isOpen: boolean
  onClose: () => void
  moduleData: Course[]
  selectedModules: Course[]
  onSubmit: (selectedModules: Course[]) => void
}

export default function ModuleSelectionModal({
  isOpen,
  onClose,
  moduleData,
  selectedModules,
  onSubmit,
}: ModuleSelectionModalProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [localSelected, setLocalSelected] = useState<Course[]>(selectedModules)

  const filteredModules = moduleData.filter((mod) =>
    mod.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleSelect = (module: Course) => {
    if (localSelected.some((m) => m.id === module.id)) {
      setLocalSelected(localSelected.filter((m) => m.id !== module.id))
    } else {
      setLocalSelected([...localSelected, module])
    }
  }

  const handleSubmit = () => {
    onSubmit(localSelected)
    onClose()
  }

  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-lg w-[800px] p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg text-black font-semibold mb-4">Select Modules</h3>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search modules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 placeholder:text-gray-400 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="max-h-[60vh] overflow-y-auto border text-black border-gray-200 rounded-md p-2 custom-scrollbar">
          {filteredModules.map((module) => (
            <div
              key={module.id}
              onClick={() => toggleSelect(module)}
              className={`cursor-pointer p-2 hover:bg-gray-50 ${
                localSelected.some((m) => m.id === module.id) ? 'bg-blue-50 text-blue-800' : ''
              }`}
            >
              {module.title}
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 pt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Save Modules
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
